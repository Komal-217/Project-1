
# Ground control points: (x_px, y_px, lat, lng, name)
gcps = [
    (496, 338, 23.175992, 80.022582, 'SAC'),
    (534, 269, 23.176871, 80.023457, 'OAT'),
    (489, 169, 23.178349, 80.022845, 'Hall1'),
    (825, 62,  23.179367, 80.027594, 'Admin'),
    (632, 273, 23.176748, 80.024624, 'LHTC'),
    (328, 395, 23.174826, 80.020862, 'Panini'),
    (448, 420, 23.174807, 80.022587, 'MaaSaraswati'),
    (336, 307, 23.176284, 80.020664, 'Courts')
]

# Since numpy is not installed in the standard environment, let's write pure python least squares
def solve_linear(gcps):
    # Model:
    # lng = al * x + cl
    # lat = bd * y + cd
    # (Since north is up, bl=0, ad=0 in Mercator screenshot)
    # Let's test with full affine first:
    N = len(gcps)
    
    Sx = sum(p[0] for p in gcps)
    Sy = sum(p[1] for p in gcps)
    Sxx = sum(p[0]**2 for p in gcps)
    Syy = sum(p[1]**2 for p in gcps)
    Sxy = sum(p[0]*p[1] for p in gcps)
    
    def solve_3(targets):
        Sz = sum(targets)
        Sxz = sum(p[0]*z for p, z in zip(gcps, targets))
        Syz = sum(p[1]*z for p, z in zip(gcps, targets))
        
        M = [
            [Sxx, Sxy, Sx],
            [Sxy, Syy, Sy],
            [Sx,  Sy,  N ]
        ]
        
        # Invert 3x3
        def det3(m):
            return (m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])
                  - m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])
                  + m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]))
        D = det3(M)
        
        Ma = [ [Sxz, Sxy, Sx], [Syz, Syy, Sy], [Sz, Sy, N] ]
        Mb = [ [Sxx, Sxz, Sx], [Sxy, Syz, Sy], [Sx, Sz, N] ]
        Mc = [ [Sxx, Sxy, Sxz], [Sxy, Syy, Syz], [Sx, Sy, Sz] ]
        return det3(Ma)/D, det3(Mb)/D, det3(Mc)/D

    al, bl, cl = solve_3([p[3] for p in gcps]) # lng
    ad, bd, cd = solve_3([p[2] for p in gcps]) # lat
    return al, bl, cl, ad, bd, cd

al, bl, cl, ad, bd, cd = solve_linear(gcps)
print(f"al={al:.10e}, bl={bl:.10e}, cl={cl:.8f}")
print(f"ad={ad:.10e}, bd={bd:.10e}, cd={cd:.8f}")

for x, y, lat, lng, name in gcps:
    plng = al*x + bl*y + cl
    plat = ad*x + bd*y + cd
    dlat_m = (lat - plat) * 111139
    dlng_m = (lng - plng) * 102188
    dist = (dlat_m**2 + dlng_m**2)**0.5
    print(f"{name:12s}: error = {dist:.2f} m (dlat={dlat_m:.1f}m, dlng={dlng_m:.1f}m)")
