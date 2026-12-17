/* ============================================================================
   TEAM SUDARSHAN — CENTRAL SITE DATA (data/site-data.js)
   Edit ONLY this file to add/update team members, drones, competitions, or gallery photos.
   Works both on GitHub Pages AND when double-clicking local .html files!
   ============================================================================ */

window.TEAM_DATA = {
  coreLeadership: [
    { name: "Yash Gupta", roleLabel: "CAPTAIN" },
    { name: "Nayan Bohra", roleLabel: "VICE CAPTAIN" }
  ],
  advisor: {
    name: "Prof. Prashant Kharote",
    roleLabel: "FACULTY ADVISOR",
    sub: "Provides mentorship and project oversight"
  },
  departmentHeads: [
    { name: "Yash Gupta", roleLabel: "ELECTRONICS HEAD" },
    { name: "Nayan Bohra", roleLabel: "MANUFACTURING HEAD" },
    { name: "Darsheel Shah", roleLabel: "AVIONICS HEAD" },
    { name: "TBA", roleLabel: "SMDC HEAD" }
  ],
  members: [
    "Abhinav",
    "Aditya Dubey",
    "Ananya Gupta",
    "Arnav Dhakad",
    "Heer Shethia",
    "Hrishi Mehta",
    "Ishan Kinalekar",
    "Ishita Manchanda",
    "Monish Shah",
    "Pranjali Shenvi",
    "Rianna Mishra",
    "Shiv Bhatt",
    "Shrihari Deshpande",
    "Sneh Rupapara",
    "Swarga Lakeshri"
  ],
  profiles: {
    "Yash Gupta": { role: "Core", year: "3rd Year", course: "B.Tech EXTC", photo: "assets/images/Yash Gupta.jpeg" },
    "Nayan Bohra": { role: "Core", year: "2nd Year", course: "B.Tech EXTC", photo: "assets/images/Nayan Bohra.jpeg" },
    "Prof. Prashant Kharote": { role: "Advisor", year: "—", course: "NMIMS MPSTME", photo: "assets/images/Prof. Prashant Kharote.jpeg" },
    "Darsheel Shah": { role: "Core", year: "2nd Year", course: "B.Tech EXTC", photo: "assets/images/Darsheel Shah.jpeg" },
    "TBA": { role: "Core", year: "TBA", course: "TBA", photo: "" },
    "Abhinav": { role: "Executive", year: "1st Year", course: "TBA", photo: "assets/images/Abhinav.jpeg" },
    "Aditya Dubey": { role: "Executive", year: "3rd Year", course: "B.Tech EXTC", photo: "assets/images/Aditya Dubey.jpeg" },
    "Ananya Gupta": { role: "Executive", year: "TBA", course: "TBA", photo: "assets/images/Ananya Gupta.jpeg" },
    "Arnav Dhakad": { role: "Executive", year: "3rd Year", course: "TBA", photo: "assets/images/Arnav Dhakad.jpeg" },
    "Heer Shethia": { role: "Executive", year: "2nd Year", course: "TBA", photo: "assets/images/Heer Shethia.jpeg" },
    "Hrishi Mehta": { role: "Executive", year: "1st Year", course: "B.Tech CSE (Cyber Security)", photo: "assets/images/Hrishi Mehta.jpeg" },
    "Ishan Kinalekar": { role: "Executive", year: "1st Year", course: "B.Tech EXTC", photo: "assets/images/Ishan Kinalekar.jpeg" },
    "Ishita Manchanda": { role: "Executive", year: "2nd Year", course: "TBA", photo: "assets/images/Ishita Manchanda.jpeg" },
    "Monish Shah": { role: "Executive", year: "2nd Year", course: "B.Tech EXTC", photo: "assets/images/Monish Shah.jpeg" },
    "Pranjali Shenvi": { role: "Executive", year: "2nd Year", course: "TBA", photo: "assets/images/Pranjali Shenvi.jpeg" },
    "Rianna Mishra": { role: "Executive", year: "1st Year", course: "TBA", photo: "assets/images/Rianna Mishra.jpeg" },
    "Shiv Bhatt": { role: "Executive", year: "1st Year", course: "B.Tech EXTC", photo: "assets/images/Shiv Bhatt.jpeg" },
    "Shrihari Deshpande": { role: "Executive", year: "2nd Year", course: "B.Tech EXTC", photo: "assets/images/Shrihari Deshpande.jpeg" },
    "Sneh Rupapara": { role: "Executive", year: "2nd Year", course: "B.Tech EXTC", photo: "assets/images/Sneh Rupapara.jpeg" },
    "Swarga Lakeshri": { role: "Executive", year: "1st Year", course: "TBA", photo: "assets/images/Swarga Lakeshri.jpeg" }
  }
};

window.DRONE_DATA = {
  years: [
    {
      title: "1ST YEAR",
      badge: "2025–2026",
      drones: ["chakraview"]
    },
    {
      title: "2ND YEAR",
      badge: "2026–2027",
      drones: ["nidar", "deimos"]
    }
  ],
  items: {
    chakraview: {
      name: "ChakraView",
      eventTag: "ISDC 2026",
      event: "SPROS ISDC 2026 — Global Rank 11",
      eventShort: "SPROS ISDC 2026",
      image: "assets/images/YR1 - ISDC 26.jpeg",
      svgTitle: "CHAKRAVIEW",
      svgSub: "ISDC 2026",
      brief: "First-year multirotor platform developed by Team Sudarshan for the SPROS International Space Drone Challenge (ISDC) 2026, where the team secured Global Rank 11.",
      ongoing: false,
      categories: [
        {
          title: "1. Core Flight & Propulsion",
          cls: "cat-1",
          items: [
            { label: "Frame", value: "S500 Quadcopter Frame (CF + glass-fiber reinforced nylon arms, high landing gear)" },
            { label: "Flight Controller", value: "Pixhawk Pix6C Mini (ArduPilot firmware)" },
            { label: "Motors", value: "4× DJI 920KV BLDC Motors" },
            { label: "ESCs", value: "4× Ready-to-Sky 40A ESCs" },
            { label: "Propellers", value: "1045 Propellers" }
          ]
        },
        {
          title: "2. Power System",
          cls: "cat-2",
          items: [
            { label: "Battery", value: "2× 3S 4200mAh Li-Po (primary + swappable backup)" },
            { label: "Power Distribution", value: "PM06 Power Distribution Module" },
            { label: "Supporting Gear", value: "LiPo voltage tester, UBEC & battery charger" }
          ]
        },
        {
          title: "3. Control, Video & Navigation",
          cls: "cat-3",
          items: [
            { label: "RC Link", value: "Skydroid H12 Pro (2.4 GHz TX/RX)" },
            { label: "FPV Camera & VTX", value: "Skydroid C10 Pro (3-axis gimbal, 1080p 25fps)" },
            { label: "Navigation", value: "GPS Module & Telemetry Module (≤ 3m GS antenna)" },
            { label: "Onboard Sensors", value: "IMU (accel + gyro), barometer, magnetometer, voltage/current sensors" }
          ]
        },
        {
          title: "4. Mission Payloads & Safety",
          cls: "cat-4",
          items: [
            { label: "Solar Cleaning Payload", value: "Suspended microfiber cloth wiper via nylon harness" },
            { label: "Science Payload", value: "Environmental sensor module (temp, humidity, air pressure)" },
            { label: "Safety Mechanism", value: "Hardware remote kill-switch wired to ESC power" }
          ]
        }
      ]
    },
    nidar: {
      name: "NIDAR Drone",
      eventTag: "NIDAR 2026–27",
      event: "NIDAR 2026–27 (Drone Federation India)",
      eventShort: "NIDAR 2026–27",
      image: "assets/images/YR2 - NIDAR Drone.jpeg",
      svgTitle: "NIDAR DRONE",
      svgSub: "NIDAR 2026–27",
      brief: "Second-year autonomous UAV platform under active development for the National Innovation Challenge for Drone Application and Research (NIDAR 2026–27).",
      ongoing: true,
      notice: "To be informed soon — event still ongoing."
    },
    deimos: {
      name: "Deimos",
      eventTag: "ISDC 2027",
      event: "SPROS ISDC 2027",
      eventShort: "SPROS ISDC 2027",
      image: "assets/images/YR2 - Deimos.jpeg",
      svgTitle: "DEIMOS",
      svgSub: "ISDC 2027",
      brief: "Team Sudarshan's second-year autonomous space-drone platform under active development for SPROS ISDC 2027.",
      ongoing: true,
      notice: "To be informed soon — event still ongoing."
    }
  }
};

window.COMPETITIONS_DATA = [
  {
    title: "YEAR 1",
    badge: "2025–2026",
    items: [
      {
        year: "2026",
        result: "GLOBAL RANK 11 • COMPLETED",
        name: "SPROS ISDC 2026",
        desc: "International Space Drone Challenge 2026, featuring Team Sudarshan's ChakraView multirotor platform."
      },
      {
        year: "2026",
        result: "COMPETED",
        name: "TechnoXian WRC",
        desc: "World Robotics Championship participation showcasing autonomous robotics and embedded control systems."
      },
      {
        year: "2026",
        result: "COMPETED",
        name: "Smart India Hackathon",
        desc: "National-level engineering hackathon solving real-world hardware and software problem statements."
      }
    ]
  },
  {
    title: "YEAR 2",
    badge: "2026–2027",
    items: [
      {
        year: "2026–2027",
        result: "ACTIVE",
        name: "NIDAR 2026–27",
        desc: "National Innovation Challenge for Drone Application and Research organized by Drone Federation India."
      },
      {
        year: "2027",
        result: "ACTIVE",
        name: "SPROS ISDC 2027",
        desc: "International Space Drone Challenge 2027 featuring the Deimos autonomous UAV with environmental sensing and payload drop."
      }
    ]
  }
];

window.GALLERY_DATA = [
  {
    yearTitle: "YEAR 1 — 2025–2026",
    highlight: {
      src: "assets/images/YR1 - Team Sudarshan.jpeg",
      altExt: "assets/images/YR1 - Team Sudarshan.jpg",
      caption: "YR1 — Team Sudarshan"
    },
    items: [
      { src: "assets/images/YR1 - ISDC 26.jpeg", altExt: "assets/images/YR1 - ISDC 26.jpg", caption: "YR1 — ISDC 26" },
      { src: "assets/images/YR1 - Flight Test.jpeg", altExt: "assets/images/YR1 - Flight Test.jpg", caption: "YR1 — Flight Test" },
      { src: "assets/images/YR1 - First Year Multirotor Fleet.jpeg", altExt: "assets/images/YR1 - First Year Multirotor Fleet.jpg", caption: "YR1 — First Year Multirotor Fleet" },
      { src: "assets/images/YR1 - Assembly & Learning.jpeg", altExt: "assets/images/YR1 - Assembly & Learning.jpg", caption: "YR1 — Assembly & Learning" }
    ]
  },
  {
    yearTitle: "YEAR 2 — 2026–2027",
    highlight: null,
    items: [
      { src: "assets/images/YR2 - Mission Planner Learning.jpg", altExt: "assets/images/YR2 - Mission Planner Learning.jpeg", caption: "YR2 — Mission Planner Learning" }
    ]
  }
];
