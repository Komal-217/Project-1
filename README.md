# Campus Route Optimizer — IIITDM Jabalpur

Routes between campus locations along the **real campus road network**, traced
from satellite imagery. Accounts for distance, walking time, surface,
accessibility, lighting and time-of-day congestion, and works out the best
order to visit multiple stops.

**Zero dependencies.** Python 3.10+ standard library only. No pip, no npm, no
internet, no build step.

```bash
python run.py                  # then open http://127.0.0.1:8000
python run.py --reset          # rebuild campus.db from backend/seed_data.py
python -m tests.test_engine    # 31 assertions
```

If `python run.py` says *no such file*, you are one folder too high — Windows
extracts the zip into a folder of the same name. `cd campus-route-optimizer`
first, and check `dir` shows `run.py`.

---

## What changed from a generic prototype

The graph is no longer invented. Every road is traced from the marked route
network, so **the router can only ever send you along paths that exist**. The
map is drawn from that same data — one source of truth, no second copy of the
campus living in JavaScript.

19 named places, 25 junctions, 56 paths, 7.6 km of mapped network.

**Places:** Admin Block · Lab Complex · LHTC · Library · PHC · OAT · SAC ·
Ground · Courts · Mess · MS · H1 · H4 · Panini · Faculty Residences · Narmada ·
Narmada-2 · Visitor Hostel · Main Gate

---

## The one idea the whole system is built on

**Physical facts live in the database. Cost is computed at query time.**

An edge stores what it *is* — 233 m, dirt surface, unlit. It never stores a
weight. `backend/cost.py` turns those facts plus your preferences into the
single number Dijkstra minimises.

That is why one graph answers five different questions. Courts → SAC:

| preference | time | distance | route |
|---|---|---|---|
| fastest | 4m 19s | 299 m | straight across the ground |
| step-free | 6m 28s | 533 m | around via H4 junction and the south road |
| night-safe | 6m 43s | 550 m | the long way round on lit roads via the Mess |

Same graph, same algorithm, same database. The dirt path across the ground is
unlit, so at night its cost triples and Dijkstra abandons it on its own. Nobody
wrote an `if night then avoid` rule anywhere.

Blocking is done by returning `None`, not a huge number. A huge number means
"use it if desperate"; for a wheelchair user a staircase is not a last resort,
it is a wall.

---

## Component map

Dependencies point one way only. Nothing lower ever imports anything higher.

```
frontend/index.html      7. Map, pickers, results. No routing logic.
        │  HTTP + JSON
backend/api.py           6. Parse, validate, serialise, choose status codes.
backend/engine.py        5. Dijkstra, A*, Held-Karp, 2-opt.
backend/cost.py          4. attributes + preferences + time  →  a number
backend/graph.py         3. Adjacency list, built once, held in RAM.
backend/database.py      2. SQL schema, seeding, row → object.
backend/models.py        1. What a campus IS. Imports nothing.
backend/seed_data.py     0. The campus itself. The only file with real data.
```

| File | Read it for |
|---|---|
| `models.py` | topology vs geometry; why junction nodes exist |
| `seed_data.py` | the traced network, and how honest the data actually is |
| `database.py` | schema design; when *not* to normalise (geometry as JSON) |
| `graph.py` | adjacency list vs matrix; the cache-staleness tradeoff |
| `cost.py` | the two rules a cost function must obey or Dijkstra breaks |
| `engine.py` | why Dijkstra is correct; why A\* is Dijkstra with a hint |
| `api.py` | 400 vs 422 vs 500; how much boilerplate a framework saves you |
| `frontend/index.html` | pan/zoom by viewBox; why the client stays dumb |

### Topology is not geometry

The search only knows *"j_plaza connects to j_oat"*. The fact that the road
bends around the OAT is a list of shape points carried alongside, used for
drawing and for measuring true length. Dijkstra never reads it. That
separation is why a curved, realistic map costs the routing engine nothing.

It also fixes a real error: a bending road is genuinely longer than the
crow-flies gap, and measuring along the polyline stops the app under-reporting
every walk on campus.

---

## Using it

- **Tap any building** on the map → *Start here* or *Add as stop*.
- Pick several stops; the server solves the **visiting order**, not just the
  path. That is the Travelling Salesman Problem — exact via Held-Karp up to 9
  stops, nearest-neighbour + 2-opt beyond.
- Drag to pan, scroll to zoom, *Fit campus* to reset.
- **Compare all preferences** runs the same request five ways. This is the
  single most convincing thing to show a judge.

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/nodes` | places, junctions, road geometry, map size |
| GET | `/api/graph` | counts, total mapped km, connectivity check |
| POST | `/api/route` | the main endpoint |
| POST | `/api/compare` | same input, every mode |
| POST | `/api/admin/reload` | rebuild the in-memory graph from the database |

```bash
curl -X POST http://127.0.0.1:8000/api/route \
  -H 'Content-Type: application/json' \
  -d '{"start":"h1","destinations":["library","mess","narmada"],
       "mode":"fastest","avoid_congestion":false,
       "walking_speed_factor":1.0,"depart_at":"2026-09-07T13:00"}'
```

`mode` ∈ `fastest` `shortest` `accessible` `night` `covered`.

Status codes carry meaning. `400` — you sent something malformed. `422` — the
request was fine but cannot be satisfied; *"no step-free route exists"* is a
real answer, not a bug. `500` — the server is broken.

---

## How accurate is the data, honestly

Say this before a judge finds it.

- **Road topology is traced from the marked routes.** If a road is in the app,
  it is on campus.
- **Building identities were inferred** by matching the labelled campus map
  against the satellite view. A few may be swapped. You live there — check
  `NODES` in `seed_data.py` and fix them. It is one table.
- **`METRES_PER_PIXEL = 1.5`** in `models.py` is an estimate. Calibrate it:
  walk one stretch you can measure, time it, divide. Every distance and time in
  the app scales off that single number. The on-screen scale bar is there so
  errors in it are visible.
- **`covered` / `is_lit` / `stairs` flags are plausible guesses.** These are
  exactly the attributes that make step-free and night-safe modes interesting,
  so they are the highest-value thing to go and ground-truth.
- **Congestion is a static schedule, not live data.** The schema is ready for
  real reports; the data is not.

Correcting any of this touches `seed_data.py` and nothing else. That is the
payoff of keeping data out of logic.

---

## Known limitations

- The in-memory graph goes **stale** if the database changes under a running
  server. `/api/admin/reload` is the deliberate, visible fix.
- **Time is priced at departure, not per leg.** A route starting at 12:25 is
  costed entirely at 12:25 rates even though you reach the Mess at 12:40.
  Fixing it means making cost depend on cumulative elapsed time, which turns
  this into a time-dependent shortest-path problem — solvable, genuinely harder.
- **No indoor routing.** Buildings are single points.
- **`shortest` ignores surface and congestion by design.** It answers "which
  way is physically shortest" and nothing else.

---

## Exercises, in rough order of difficulty

1. Fix three building names you know are wrong. Notice only one file changed.
2. Calibrate `METRES_PER_PIXEL` against a real measured walk.
3. Add a ramp beside one staircase. Watch step-free mode start using it.
4. Set `heuristic()` to return `0`. A\* still returns the same answer, just
   slower — understand why that *had* to be true.
5. Make it return `straight_line_m * 3`. It gets faster and starts returning
   worse routes. That is inadmissibility; see it happen.
6. Add a `traffic_reports` table plus an endpoint students can post to. Now you
   need `/api/admin/reload` for real.
7. Replace Held-Karp with brute-force `itertools.permutations` and time both at
   4, 6, 8 and 10 stops. Plot it. That curve is what NP-hard means.
8. Port `api.py` to FastAPI. `engine.py` needs zero changes — that is the
   payoff for keeping HTTP out of the engine.
