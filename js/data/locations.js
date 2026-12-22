// IIIT Jabalpur Campus Locations Data
const campusLocations = [
    {
        id: "lhtc",
        name: "LHTC",
        fullName: "Lecture Hall and Tutorial Complex",
        category: "Academic",
        description: "The primary hub for classrooms and lecture halls at IIIT Jabalpur.",
        lat: 23.176748,
        lng: 80.024624,
        imageUrl: "images/lhtc_photo.jpg",
        imageSource: "User-provided photograph of LHTC Building"
    },
    {
        id: "clc",
        name: "Core Lab Complex",
        fullName: "Core Lab Complex (CLC)",
        category: "Academic",
        description: "Houses various departmental laboratories, faculty cabins, and the Design Studio.",
        lat: 23.178477,
        lng: 80.025614,
        imageUrl: "images/lhtc_clc_wikimedia.jpg",
        imageSource: "Wikimedia Commons (Verified Core Lab Complex & Lecture Hall)"
    },
    {
        id: "cse",
        name: "CSE Department",
        fullName: "Computer Science & Engineering Department",
        category: "Academic / Department",
        description: "Academic department for Computer Science & Engineering, housing computing labs and faculty offices.",
        lat: 23.178457,
        lng: 80.026027,
        imageUrl: "images/cse_department_photo.jpg",
        imageSource: "User-provided photograph of CSE Department Building"
    },
    {
        id: "admin",
        name: "Admin Block",
        fullName: "Administrative Building",
        category: "Administrative",
        description: "The central office for administrative functions of the institute.",
        lat: 23.179367,
        lng: 80.027594,
        imageUrl: "images/admin_block_photo.jpg",
        imageSource: "User-provided photograph of Administrative Block"
    },
    {
        id: "library",
        name: "Central Library",
        fullName: "Central Library & Computer Center",
        category: "Library",
        description: "The main library and central computer center facilities.",
        lat: 23.175948,
        lng: 80.026169,
        imageUrl: "images/library_photo.jpg",
        imageSource: "User-provided photograph of Central Library"
    },
    {
        id: "hall1",
        name: "Vasistha Hostel",
        fullName: "Vasistha Hostel (Hall-1)",
        category: "Hostel",
        description: "One of the prominent halls of residence for students.",
        lat: 23.178349,
        lng: 80.022845,
        imageUrl: "images/vasistha_hostel.jpg",
        imageSource: "User-provided photograph of Vasistha Hostel entrance"
    },
    {
        id: "vivekananda",
        name: "Vivekananda Hostel",
        fullName: "Vivekananda Hostel",
        category: "Hostel",
        description: "A prominent hostel on campus known for its modern facilities.",
        lat: 23.177070,
        lng: 80.019394,
        imageUrl: "images/vivekananda_hostel.jpg",
        imageSource: "User-provided photograph of Vivekananda Hostel entrance"
    },
    {
        id: "panini",
        name: "Panini Hostel",
        fullName: "Panini Hostel",
        category: "Hostel",
        description: "A major residential hall for students.",
        lat: 23.174826,
        lng: 80.020862,
        imageUrl: "images/hostel_user_photo.jpg",
        imageSource: "User-provided photograph of campus hostel"
    },
    {
        id: "maasaraswati",
        name: "Maa Saraswati Girls Hostel",
        fullName: "Maa Saraswati Girls Hostel",
        category: "Hostel",
        description: "The primary residential facility for female students at IIIT Jabalpur.",
        lat: 23.174807,
        lng: 80.022587,
        imageUrl: "images/maa_saraswati_hostel.jpg",
        imageSource: "User-provided photograph of Maa Saraswati Girls Hostel"
    },
    {
        id: "aryabhatta",
        name: "Aryabhatta Hostel",
        fullName: "Aryabhatta Hostel (Hall-3)",
        category: "Hostel",
        description: "Hall of residence III for students.",
        lat: 23.177309,
        lng: 80.019890,
        imageUrl: "images/aryabhatta_hostel.jpg",
        imageSource: "User-provided photograph of Aryabhatta Hostel entrance"
    },
    {
        id: "sac",
        name: "SAC",
        fullName: "Student Activity Centre",
        category: "Sports & Recreation",
        description: "A hub for student clubs, gym, and extracurricular activities.",
        lat: 23.175992,
        lng: 80.022582,
        imageUrl: "images/sac_photo.jpg",
        imageSource: "User-provided photograph of Student Activity Centre (SAC)"
    },
    {
        id: "phc",
        name: "Primary Healthcare Center",
        fullName: "PHC",
        category: "Medical",
        description: "Medical support facility located on campus.",
        lat: 23.175224,
        lng: 80.027511,
        imageUrl: "images/phc_photo.jpg",
        imageSource: "User-provided photograph of Primary Health Centre (PHC)"
    },
    {
        id: "oat",
        name: "Open Air Theatre",
        fullName: "Open Air Theatre (OAT)",
        category: "Recreation",
        description: "Used for cultural events, festivals, and large gatherings.",
        lat: 23.176871,
        lng: 80.023457,
        imageUrl: "images/oat_photo.jpg",
        imageSource: "User-provided photograph of Open Air Theatre (OAT)"
    },
    {
        id: "mess",
        name: "Central Mess",
        fullName: "Central Dining Facility",
        category: "Food",
        description: "The primary dining facility for students residing on campus.",
        lat: 23.177374,
        lng: 80.021247,
        imageUrl: "images/central_mess_photo.jpg",
        imageSource: "User-provided photograph of Central Mess"
    },
    {
        id: "nescafe",
        name: "Nescafe",
        fullName: "Nescafe Outlet",
        category: "Food / Cafe",
        description: "A popular spot for coffee and quick snacks on campus.",
        lat: 23.178908,
        lng: 80.022185,
        imageUrl: "images/nescafe_photo.jpg",
        imageSource: "User-provided photograph of Nescafe outlet"
    },
    {
        id: "gate",
        name: "Main Gate",
        fullName: "Campus Main Entrance",
        category: "Entrance/Gate",
        description: "The main entrance to the IIITDM Jabalpur campus.",
        lat: 23.179871,
        lng: 80.026723,
        imageUrl: "images/main_gate_photo.jpg",
        imageSource: "User-provided photograph of Campus Main Gate"
    }
];
