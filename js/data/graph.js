// IIITDM Jabalpur Blue-Line Campus Path Network & Routing Graph
// Digitized directly from user reference satellite map with walkable blue lines
const pathNodes = {
    "bp_gate_top": { lat: 23.179871, lng: 80.026723 },
    "bp_admin_junc": { lat: 23.178721, lng: 80.027352 },
    "bp_admin_north": { lat: 23.179672, lng: 80.028093 },
    "bp_admin_east": { lat: 23.177756, lng: 80.029579 },
    "bp_admin_se": { lat: 23.177367, lng: 80.028109 },
    "bp_admin_front": { lat: 23.179367, lng: 80.027594 },
    "bp_road_admin_acad": { lat: 23.179014, lng: 80.026747 },
    "bp_circ_top": { lat: 23.178714, lng: 80.024798 },
    "bp_circ_ne": { lat: 23.178207, lng: 80.025737 },
    "bp_circ_east": { lat: 23.177054, lng: 80.026435 },
    "bp_circ_se": { lat: 23.175574, lng: 80.025735 },
    "bp_circ_south": { lat: 23.175477, lng: 80.025039 },
    "bp_circ_sw": { lat: 23.176115, lng: 80.024107 },
    "bp_circ_west": { lat: 23.177238, lng: 80.024029 },
    "bp_circ_nw": { lat: 23.178147, lng: 80.024284 },
    "bp_clc_junc": { lat: 23.178477, lng: 80.025614 },
    "bp_clc_cse": { lat: 23.178457, lng: 80.026027 },
    "bp_lhtc_cross": { lat: 23.176782, lng: 80.023935 },
    "bp_lhtc_front": { lat: 23.176748, lng: 80.024624 },
    "bp_lhtc_inner_arc": { lat: 23.176320, lng: 80.025291 },
    "bp_lib_junc": { lat: 23.176579, lng: 80.028067 },
    "bp_lib_spur": { lat: 23.175948, lng: 80.026169 },
    "bp_phc_junc": { lat: 23.175618, lng: 80.027532 },
    "bp_phc_front": { lat: 23.175224, lng: 80.027511 },
    "bp_circle_phc_link": { lat: 23.175385, lng: 80.026898 },
    "bp_se_exit": { lat: 23.173749, lng: 80.028054 },
    "bp_north_road_mid": { lat: 23.179048, lng: 80.023366 },
    "bp_hall1_north": { lat: 23.179092, lng: 80.022471 },
    "bp_hall1_front": { lat: 23.178363, lng: 80.022570 },
    "bp_hall1_south": { lat: 23.177309, lng: 80.022583 },
    "bp_spine_mid": { lat: 23.177334, lng: 80.023412 },
    "bp_mess_road": { lat: 23.177280, lng: 80.021822 },
    "bp_mess_front": { lat: 23.177374, lng: 80.021247 },
    "bp_nescafe": { lat: 23.178908, lng: 80.022185 },
    "bp_oat_junc": { lat: 23.176782, lng: 80.023935 },
    "bp_sac_front": { lat: 23.175992, lng: 80.022582 },
    "bp_ms_front": { lat: 23.174807, lng: 80.022587 },
    "bp_ground_east": { lat: 23.176652, lng: 80.022548 },
    "bp_west_junc": { lat: 23.177137, lng: 80.020710 },
    "bp_h3_front": { lat: 23.177309, lng: 80.019890 },
    "bp_h4_front": { lat: 23.177070, lng: 80.019394 },
    "bp_courts_top": { lat: 23.176301, lng: 80.020320 },
    "bp_courts_front": { lat: 23.176284, lng: 80.020664 },
    "bp_courts_bottom": { lat: 23.175124, lng: 80.020160 },
    "bp_outer_nw1": { lat: 23.178292, lng: 80.021324 },
    "bp_outer_nw2": { lat: 23.177493, lng: 80.020176 },
    "bp_outer_nw3": { lat: 23.177139, lng: 80.019329 },
    "bp_outer_west_corner": { lat: 23.176598, lng: 80.016953 },
    "bp_outer_sw1": { lat: 23.175672, lng: 80.017042 },
    "bp_outer_sw2": { lat: 23.175454, lng: 80.017444 },
    "bp_outer_south1": { lat: 23.175196, lng: 80.018673 },
    "bp_panini_front": { lat: 23.174760, lng: 80.020859 },
    "bp_south_east_link": { lat: 23.174571, lng: 80.022575 },
};

// Combine locations and path nodes for graph generation
const allNodes = {};
campusLocations.forEach(loc => {
    allNodes[loc.id] = { lat: loc.lat, lng: loc.lng, isLocation: true, name: loc.name };
});
Object.keys(pathNodes).forEach(key => {
    allNodes[key] = { ...pathNodes[key], isLocation: false };
});

// Walkable path edges digitized from blue-line reference
const edges = [
    { from: "bp_gate_top", to: "bp_admin_junc", dist: 143, cong: "low", acc: true },
    { from: "bp_admin_junc", to: "bp_admin_front", dist: 76, cong: "low", acc: true },
    { from: "bp_admin_junc", to: "bp_admin_north", dist: 130, cong: "low", acc: true },
    { from: "bp_admin_north", to: "bp_admin_east", dist: 262, cong: "low", acc: true },
    { from: "bp_admin_east", to: "bp_admin_se", dist: 156, cong: "low", acc: true },
    { from: "bp_admin_se", to: "bp_lib_junc", dist: 88, cong: "low", acc: true },
    { from: "bp_admin_junc", to: "bp_road_admin_acad", dist: 70, cong: "medium", acc: true },
    { from: "bp_road_admin_acad", to: "bp_circ_top", dist: 202, cong: "medium", acc: true },
    { from: "bp_road_admin_acad", to: "bp_circ_ne", dist: 137, cong: "medium", acc: true },
    { from: "bp_circ_top", to: "bp_circ_ne", dist: 111, cong: "medium", acc: true },
    { from: "bp_circ_ne", to: "bp_circ_east", dist: 147, cong: "medium", acc: true },
    { from: "bp_circ_east", to: "bp_circ_se", dist: 179, cong: "medium", acc: true },
    { from: "bp_circ_se", to: "bp_circ_south", dist: 72, cong: "medium", acc: true },
    { from: "bp_circ_south", to: "bp_circ_sw", dist: 119, cong: "medium", acc: true },
    { from: "bp_circ_sw", to: "bp_circ_west", dist: 125, cong: "medium", acc: true },
    { from: "bp_circ_west", to: "bp_circ_nw", dist: 104, cong: "medium", acc: true },
    { from: "bp_circ_nw", to: "bp_circ_top", dist: 82, cong: "medium", acc: true },
    { from: "bp_circ_top", to: "bp_clc_junc", dist: 87, cong: "medium", acc: true },
    { from: "bp_clc_junc", to: "bp_clc_cse", dist: 42, cong: "low", acc: true },
    { from: "bp_clc_cse", to: "bp_circ_ne", dist: 41, cong: "low", acc: true },
    { from: "bp_circ_west", to: "bp_lhtc_cross", dist: 52, cong: "high", acc: true },
    { from: "bp_lhtc_cross", to: "bp_lhtc_front", dist: 71, cong: "high", acc: true },
    { from: "bp_lhtc_front", to: "bp_lhtc_inner_arc", dist: 83, cong: "medium", acc: true },
    { from: "bp_lhtc_inner_arc", to: "bp_circ_se", dist: 95, cong: "medium", acc: true },
    { from: "bp_circ_east", to: "bp_lib_spur", dist: 126, cong: "low", acc: true },
    { from: "bp_lib_spur", to: "bp_lib_junc", dist: 206, cong: "low", acc: true },
    { from: "bp_lib_junc", to: "bp_phc_junc", dist: 120, cong: "low", acc: true },
    { from: "bp_phc_junc", to: "bp_phc_front", dist: 44, cong: "low", acc: true },
    { from: "bp_phc_junc", to: "bp_circle_phc_link", dist: 70, cong: "low", acc: true },
    { from: "bp_circle_phc_link", to: "bp_circ_south", dist: 190, cong: "low", acc: true },
    { from: "bp_phc_junc", to: "bp_se_exit", dist: 215, cong: "low", acc: true },
    { from: "bp_circ_top", to: "bp_north_road_mid", dist: 151, cong: "low", acc: true },
    { from: "bp_north_road_mid", to: "bp_hall1_north", dist: 92, cong: "low", acc: true },
    { from: "bp_hall1_north", to: "bp_nescafe", dist: 36, cong: "medium", acc: true },
    { from: "bp_hall1_north", to: "bp_hall1_front", dist: 82, cong: "low", acc: true },
    { from: "bp_hall1_front", to: "bp_hall1_south", dist: 117, cong: "low", acc: true },
    { from: "bp_hall1_north", to: "bp_outer_nw1", dist: 147, cong: "low", acc: true },
    { from: "bp_circ_west", to: "bp_spine_mid", dist: 64, cong: "medium", acc: true },
    { from: "bp_spine_mid", to: "bp_hall1_south", dist: 85, cong: "medium", acc: true },
    { from: "bp_hall1_south", to: "bp_mess_road", dist: 78, cong: "medium", acc: true },
    { from: "bp_mess_road", to: "bp_nescafe", dist: 185, cong: "medium", acc: true },
    { from: "bp_mess_road", to: "bp_mess_front", dist: 60, cong: "high", acc: true },
    { from: "bp_mess_front", to: "bp_west_junc", dist: 61, cong: "medium", acc: true },
    { from: "bp_lhtc_cross", to: "bp_oat_junc", dist: 10, cong: "low", acc: false },
    { from: "bp_oat_junc", to: "bp_ground_east", dist: 143, cong: "medium", acc: true },
    { from: "bp_ground_east", to: "bp_sac_front", dist: 73, cong: "medium", acc: true },
    { from: "bp_sac_front", to: "bp_ms_front", dist: 132, cong: "low", acc: true },
    { from: "bp_ms_front", to: "bp_south_east_link", dist: 26, cong: "low", acc: true },
    { from: "bp_hall1_south", to: "bp_ground_east", dist: 73, cong: "medium", acc: true },
    { from: "bp_west_junc", to: "bp_h3_front", dist: 86, cong: "low", acc: true },
    { from: "bp_h3_front", to: "bp_h4_front", dist: 57, cong: "low", acc: true },
    { from: "bp_west_junc", to: "bp_courts_top", dist: 101, cong: "medium", acc: true },
    { from: "bp_courts_top", to: "bp_courts_front", dist: 35, cong: "low", acc: true },
    { from: "bp_courts_top", to: "bp_h3_front", dist: 120, cong: "low", acc: true },
    { from: "bp_courts_top", to: "bp_courts_bottom", dist: 132, cong: "low", acc: true },
    { from: "bp_h4_front", to: "bp_courts_bottom", dist: 230, cong: "low", acc: true },
    { from: "bp_courts_bottom", to: "bp_panini_front", dist: 82, cong: "low", acc: true },
    { from: "bp_panini_front", to: "bp_south_east_link", dist: 177, cong: "low", acc: true },
    { from: "bp_outer_nw1", to: "bp_outer_nw2", dist: 147, cong: "low", acc: true },
    { from: "bp_outer_nw2", to: "bp_outer_nw3", dist: 95, cong: "low", acc: true },
    { from: "bp_outer_nw3", to: "bp_h4_front", dist: 10, cong: "low", acc: true },
    { from: "bp_outer_nw3", to: "bp_outer_west_corner", dist: 250, cong: "low", acc: true },
    { from: "bp_outer_west_corner", to: "bp_outer_sw1", dist: 103, cong: "low", acc: true },
    { from: "bp_outer_sw1", to: "bp_outer_sw2", dist: 48, cong: "low", acc: true },
    { from: "bp_outer_sw2", to: "bp_outer_south1", dist: 129, cong: "low", acc: true },
    { from: "bp_outer_south1", to: "bp_courts_bottom", dist: 152, cong: "low", acc: true },
    { from: "admin", to: "bp_admin_front", dist: 10, cong: "low", acc: true },
    { from: "gate", to: "bp_gate_top", dist: 10, cong: "low", acc: true },
    { from: "clc", to: "bp_clc_junc", dist: 10, cong: "medium", acc: true },
    { from: "cse", to: "bp_clc_cse", dist: 10, cong: "low", acc: true },
    { from: "lhtc", to: "bp_lhtc_front", dist: 10, cong: "high", acc: true },
    { from: "library", to: "bp_lib_spur", dist: 10, cong: "low", acc: true },
    { from: "phc", to: "bp_phc_front", dist: 10, cong: "low", acc: true },
    { from: "oat", to: "bp_oat_junc", dist: 50, cong: "low", acc: false },
    { from: "sac", to: "bp_sac_front", dist: 10, cong: "medium", acc: true },
    { from: "mess", to: "bp_mess_front", dist: 10, cong: "high", acc: true },
    { from: "nescafe", to: "bp_nescafe", dist: 10, cong: "medium", acc: true },
    { from: "hall1", to: "bp_hall1_front", dist: 28, cong: "low", acc: true },
    { from: "aryabhatta", to: "bp_h3_front", dist: 10, cong: "low", acc: true },
    { from: "vivekananda", to: "bp_h4_front", dist: 10, cong: "low", acc: true },
    { from: "panini", to: "bp_panini_front", dist: 10, cong: "low", acc: true },
    { from: "maasaraswati", to: "bp_ms_front", dist: 10, cong: "low", acc: true }
];

// Build adjacency list
const graph = {};
Object.keys(allNodes).forEach(node => { graph[node] = {}; });

edges.forEach(edge => {
    // Add bidirectional edges
    graph[edge.from][edge.to] = { 
        distance: edge.dist, 
        congestion: edge.cong,
        accessible: edge.acc 
    };
    graph[edge.to][edge.from] = { 
        distance: edge.dist, 
        congestion: edge.cong,
        accessible: edge.acc 
    };
});


