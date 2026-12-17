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
  alumni: [],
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
        id: "spros-isdc-2026",
        droneKey: "chakraview",
        year: "2026",
        status: "competed",
        result: "GLOBAL RANK 11 • COMPETED",
        name: "SPROS ISDC 2026",
        desc: "International Space Drone Challenge 2026, featuring Team Sudarshan's ChakraView multirotor platform.",
        droneUsed: "ChakraView (S500 Quadcopter)",
        subsystemsUsed: ["Avionics", "Electronics", "Manufacturing", "SMDC"],
        overview: "SPROS ISDC 2026 challenged student aerospace teams to engineer a multirotor UAV capable of executing simulated extraterrestrial reconnaissance, environmental data logging, and solar-panel dust mitigation under strict weight, tetherless telemetry, and safety constraints.",
        problemStatement: "Design, fabricate, and fly a custom multirotor platform that carries an onboard environmental sensing suite and a mechanical solar-panel cleaning payload while streaming live 1080p FPV video and maintaining a 3-meter ground-station antenna ceiling.",
        ourApproach: "Team Sudarshan built ChakraView on an S500 carbon-and-nylon airframe powered by 4× DJI 920KV motors, 40A ESCs, and dual swappable 3S 4200mAh LiPo packs. Avionics ran ArduPilot on a Pixhawk Pix6C Mini with Skydroid H12 Pro telemetry and C10 Pro 3-axis gimbal FPV, paired with a suspended microfiber wiper harness and hardware remote kill-switch.",
        missionStatementPdf: {
          title: "SPROS ISDC 2026 Official Mission Statement",
          path: "assets/docs/isdc-2026-mission-statement.pdf"
        },
        resources: [
          { label: "ChakraView Platform Specifications", href: "competitions.html", type: "Internal Spec" },
          { label: "ISDC 2026 Flight Test Gallery", href: "gallary.html", type: "Media" }
        ]
      },
      {
        id: "technoxian-wrc-2026",
        droneKey: null,
        year: "2026",
        status: "competed",
        result: "COMPETED",
        name: "TechnoXian WRC",
        desc: "World Robotics Championship participation showcasing autonomous robotics and embedded control systems.",
        droneUsed: "Autonomous Embedded Robotics Platform",
        subsystemsUsed: ["Electronics", "Manufacturing", "SMDC"],
        overview: "TechnoXian World Robotics Championship brought together international collegiate robotics teams across autonomous navigation, embedded hardware, and rapid field-repair challenges.",
        problemStatement: "Engineer robust embedded actuation, real-time sensor feedback, and durable mechanical chassis assemblies capable of performing consistently under competitive arena conditions.",
        ourApproach: "Our Electronics and Manufacturing units collaborated on custom DipTrace PCB layouts, motor-driver protection stages, and OpenSCAD/3D-printed PETG sensor brackets, validated by SMDC control-loop firmware written in C++ and Python.",
        missionStatementPdf: {
          title: "TechnoXian WRC 2026 Official Mission Statement",
          path: "assets/docs/technoxian-wrc-2026-mission-statement.pdf"
        },
        resources: [
          { label: "Subsystem Architecture Overview", href: "about.html", type: "Internal Page" }
        ]
      },
      {
        id: "sih-2026",
        droneKey: null,
        year: "2026",
        status: "competed",
        result: "COMPETED",
        name: "Smart India Hackathon",
        desc: "National-level engineering hackathon solving real-world hardware and software problem statements.",
        droneUsed: "Edge-AI & Embedded Telemetry Stack",
        subsystemsUsed: ["SMDC", "Electronics"],
        overview: "Smart India Hackathon (SIH) tasked multidisciplinary teams with building deployable hardware-software prototypes addressing national infrastructure, automation, and telemetry challenges.",
        problemStatement: "Deliver an end-to-end prototype combining reliable edge sensing, automated diagnostics, and low-latency operator dashboards within hackathon sprint constraints.",
        ourApproach: "SMDC and Electronics prototyped a modular Python telemetry pipeline paired with embedded microcontrollers, applying the same real-time logging and fail-safe mindset used across our UAV flight stacks.",
        missionStatementPdf: {
          title: "Smart India Hackathon 2026 Problem Statement",
          path: "assets/docs/sih-2026-mission-statement.pdf"
        },
        resources: [
          { label: "View SMDC & Electronics Tools", href: "about.html", type: "Internal Page" }
        ]
      }
    ]
  },
  {
    title: "YEAR 2",
    badge: "2026–2027",
    items: [
      {
        id: "nidar-2026-27",
        droneKey: "nidar",
        year: "2026–2027",
        status: "active",
        result: "ACTIVE",
        name: "NIDAR 2026–27",
        desc: "National Innovation Challenge for Drone Application and Research organized by Drone Federation India.",
        droneUsed: "NIDAR Drone (Active Development)",
        subsystemsUsed: ["Avionics", "Electronics", "Manufacturing", "SMDC"],
        overview: "Organized by Drone Federation India, NIDAR 2026–27 focuses on indigenous autonomous UAV innovation, resilient flight control, and real-world mission execution.",
        problemStatement: "Develop an autonomous aerial system with high-reliability power distribution, precision waypoint navigation, and mission-specific payload integration compliant with Indian UAS standards.",
        ourApproach: "The Year 2 engineering squad is iterating on airframe weight reduction, Mission Planner autonomous flight profiles, custom power-rail diagnostics, and onboard companion-computer perception.",
        missionStatementPdf: {
          title: "NIDAR 2026–27 Official Mission Statement",
          path: "assets/docs/nidar-2026-27-mission-statement.pdf"
        },
        resources: [
          { label: "NIDAR Drone Progress Card", href: "competitions.html", type: "Internal Spec" },
          { label: "Flight Log & R&D Milestones", href: "about.html", type: "Logbook" },
          { label: "Partner With NIDAR 2026–27 Build", href: "sponsors.html", type: "Sponsorship" }
        ]
      },
      {
        id: "spros-isdc-2027",
        droneKey: "deimos",
        year: "2027",
        status: "active",
        result: "ACTIVE",
        name: "SPROS ISDC 2027",
        desc: "International Space Drone Challenge 2027 featuring the Deimos autonomous UAV with environmental sensing and payload drop.",
        droneUsed: "Deimos (Active Development)",
        subsystemsUsed: ["Avionics", "Electronics", "Manufacturing", "SMDC"],
        overview: "Building on ChakraView's Global Rank 11 finish in 2026, Deimos is Team Sudarshan's second-generation space-drone platform engineered for SPROS ISDC 2027.",
        problemStatement: "Execute autonomous planetary-analog navigation, live telemetry streaming, precision payload release, and multi-sensor environmental profiling with higher endurance and tighter mass budgets.",
        ourApproach: "We are upgrading to an optimized carbon-fiber and PETG hybrid airframe, refined ArduPilot EKF tuning, automated Python vision-assisted targeting, and modular PCB avionics bays.",
        missionStatementPdf: {
          title: "SPROS ISDC 2027 Official Mission Statement",
          path: "assets/docs/isdc-2027-mission-statement.pdf"
        },
        resources: [
          { label: "Deimos Platform Overview", href: "competitions.html", type: "Internal Spec" },
          { label: "Explore Subsystem Roles", href: "join.html", type: "Recruitment" },
          { label: "Support Deimos R&D", href: "sponsors.html", type: "Sponsorship" }
        ]
      }
    ]
  }
];

window.ABOUT_DATA = {
  mission: {
    eyebrow: "SVKM's NMIMS MPSTME • Vile Parle (West), Mumbai",
    headline: "ENGINEERING AUTONOMOUS AERIAL SYSTEMS",
    summary: "Founded at Mukesh Patel School of Technology Management & Engineering (MPSTME), Team Sudarshan is a student-led UAV and autonomous robotics squad. We take multirotor aircraft from blank CAD sheets and schematic captures to tuned ArduPilot flight tests and international podiums—most recently achieving Global Rank 11 at SPROS ISDC 2026.",
    highlights: [
      { label: "Founded", value: "2025 • NMIMS MPSTME" },
      { label: "Global Ranking", value: "Rank 11 — SPROS ISDC 2026" },
      { label: "Active Platforms", value: "ChakraView • NIDAR • Deimos" }
    ]
  },
  subsystems: [
    {
      name: "Avionics",
      leadRole: "Flight Stack, Tuning & Navigation",
      cls: "cat-1",
      description: "Owns flight controller integration, EKF sensor fusion, PID tuning, telemetry links, autonomous mission scripting, and pre-flight safety protocols.",
      tools: ["Pixhawk Pix6C Mini", "ArduPilot", "Mission Planner", "MAVLink", "Skydroid H12 Pro"]
    },
    {
      name: "Electronics",
      leadRole: "Power, PCBs & Kill-Switch Safety",
      cls: "cat-2",
      description: "Designs custom power distribution, ESC wiring harnesses, UBEC voltage regulation, battery health monitoring, and hardware remote kill-switch circuits.",
      tools: ["DipTrace", "PM06 PDB", "40A ESCs", "3S/4S LiPo Systems", "Hardware Kill-Switch"]
    },
    {
      name: "Manufacturing",
      leadRole: "Airframes, CAD & Rapid Fabrication",
      cls: "cat-3",
      description: "Models structural airframes, vibration-damped avionics mounts, landing gear, and payload release mechanisms using lightweight composites and 3D printing.",
      tools: ["OpenSCAD", "AutoCAD", "Carbon-Fiber Tubes", "PETG 3D Printing", "Nylon Harnesses"]
    },
    {
      name: "SMDC",
      leadRole: "Software, Mission, Data & Control",
      cls: "cat-4",
      description: "Builds onboard companion scripts, computer-vision target detection, environmental sensor logging pipelines, and ground-station analytics.",
      tools: ["Python", "C++", "OpenCV", "Telemetry Parsers", "Sensor Data Logging"]
    }
  ],
  flightLog: [
    {
      date: "OCT 2025",
      tag: "MAIDEN HOVER",
      title: "ChakraView Frame & Bench Thrust Validation",
      detail: "Completed S500 frame assembly with 4× DJI 920KV motors and 1045 props; verified motor spin directions, ESC calibration, and PM06 current draw on bench."
    },
    {
      date: "DEC 2025",
      tag: "AVIONICS & SAFETY",
      title: "Pixhawk Pix6C Mini & Hardware Kill-Switch Integration",
      detail: "Flashed ArduPilot firmware, calibrated IMU/compass/barometer in Mission Planner, and validated hardware remote kill-switch cutoff under load."
    },
    {
      date: "FEB 2026",
      tag: "FIELD TEST",
      title: "Tethered-to-Free Flight PID Tuning & FPV Stream",
      detail: "Conducted Loiter and AltHold stability trials with Skydroid C10 Pro 3-axis gimbal feed and dual 3S 4200mAh LiPo pack endurance checks."
    },
    {
      date: "MAR 2026",
      tag: "COMPETITION MILESTONE",
      title: "SPROS ISDC 2026 — Global Rank 11",
      detail: "Flew full mission stack with suspended microfiber solar-cleaning payload and environmental sensor suite, securing Global Rank 11."
    },
    {
      date: "2026–2027",
      tag: "ACTIVE R&D",
      title: "NIDAR & Deimos Next-Gen Autonomous Platforms",
      detail: "Developing custom DipTrace power boards, PETG/carbon-fiber hybrid brackets, and Python autonomous vision pipelines for NIDAR 2026–27 and ISDC 2027."
    }
  ]
};

window.DRONE_BASICS_DATA = {
  lead: "A practical, end-to-end engineering field guide to how multirotor uncrewed aerial vehicles fly, stabilize, distribute power, and execute autonomous missions. Written for newcomers joining Team Sudarshan and anyone curious about aerospace systems.",
  topics: ["All Chapters", "Mechanics & Frame", "Propulsion", "Avionics & Control", "Power & Safety", "Comms & Flight"],
  chapters: [
    {
      id: "ch-01",
      num: "01",
      topic: "Mechanics & Frame",
      shortLabel: "ANATOMY",
      title: "Introduction & Multirotor Anatomy",
      subtitle: "How four spinning propellers generate lift, cancel reaction torque, and maneuver in 3D space.",
      sections: [
        {
          heading: "Thrust, Weight & Why Four Rotors Work",
          paragraphs: [
            "Unlike fixed-wing aircraft that rely on forward airspeed over a wing, a multirotor UAV generates vertical lift directly from downward momentum pushed through its spinning propellers. To hover steadily, total upward thrust from all motors must equal the aircraft's all-up weight; to climb reliably with wind margin and payload headroom, engineering teams typically target a maximum thrust-to-weight ratio of at least 2:1.",
            "Every spinning propeller creates an equal and opposite aerodynamic reaction torque on the airframe. On an X-frame quadcopter, two diagonally opposite motors spin clockwise (CW) and the other two spin counter-clockwise (CCW). Because opposing pairs cancel each other's angular reaction torque at equal RPM, the frame holds its heading without needing a tail rotor."
          ],
          table: {
            headers: ["Axis / Motion", "Control Input", "Motor Speed Differential"],
            rows: [
              ["Throttle (Climb / Descend)", "Collective RPM", "All 4 motors increase or decrease speed together"],
              ["Pitch (Forward / Backward)", "Nose Tilt", "Rear pair speeds up, front pair slows down (forward pitch)"],
              ["Roll (Left / Right)", "Bank Angle", "Left pair speeds up, right pair slows down (right bank)"],
              ["Yaw (Heading Rotation)", "Torque Imbalance", "CW pair speeds up while CCW pair slows down (or vice versa)"]
            ]
          },
          tip: {
            label: "Core Intuition",
            text: "A quadcopter has no mechanical steering surfaces—every tilt, turn, and altitude hold comes solely from varying the RPM of four independent motors hundreds of times per second."
          }
        }
      ],
      media: {
        image: {
          src: "",
          alt: "Quadcopter X-frame motor spin direction and axis diagram",
          caption: "Figure 1.1 — Quadcopter CW/CCW rotor layout and pitch/roll/yaw axes (add diagram path in data/site-data.js)."
        },
        video: {
          youtubeUrl: "",
          caption: "Flight Dynamics Visual Walkthrough (add YouTube embed URL or ID in data/site-data.js)."
        }
      },
      credits: "Chapter 01 Technical Copy: Team Sudarshan Avionics & SMDC • Media Slot: Ready for team diagram/video attribution."
    },
    {
      id: "ch-02",
      num: "02",
      topic: "Mechanics & Frame",
      shortLabel: "FRAME",
      title: "Frame & Airframe Materials",
      subtitle: "Structural geometry, composite stiffness, vibration isolation, and payload clearance.",
      sections: [
        {
          heading: "Airframe Geometry & Material Choices",
          paragraphs: [
            "The airframe is the structural skeleton holding motors at fixed radial distances while protecting the flight controller, battery, and mission sensors. Frame size is measured diagonally from motor shaft to opposite motor shaft in millimeters—for example, a 500 mm class X-frame such as an S500 provides generous space for 10-inch propellers and payload harnesses.",
            "Modern student UAV frames balance stiffness against mass using woven carbon-fiber center plates, glass-fiber reinforced nylon arms, and 3D-printed PETG or nylon brackets. Excess arm flex introduces phase lag and high-frequency resonance that corrupts gyroscope readings, whereas brittle materials shatter on hard landings."
          ],
          table: {
            headers: ["Material", "Strengths", "Common UAV Role"],
            rows: [
              ["Carbon Fiber", "High stiffness-to-weight ratio, low flex", "Top/bottom plates, arm tubes, landing skids"],
              ["Glass-Reinforced Nylon", "Impact toughness, affordable replacement", "Molded arms, motor mounts, structural clips"],
              ["PETG / Nylon (3D Printed)", "Rapid custom geometry, chemical resistance", "Avionics trays, GPS masts, sensor enclosures"]
            ]
          },
          tip: {
            label: "Structural Rule",
            text: "Keep heavy components like the LiPo battery as close to the geometric center of gravity (CG) as possible so the flight controller does not waste motor authority fighting an off-balance airframe."
          }
        }
      ],
      media: {
        image: {
          src: "",
          alt: "Multirotor S500 airframe layout and center of gravity geometry",
          caption: "Figure 2.1 — Airframe wheelbase, arm stiffness, and ground clearance (add photo/CAD render in data/site-data.js)."
        },
        video: {
          youtubeUrl: "",
          caption: "Airframe Assembly & CAD Fabrication Demo (add YouTube embed URL or ID in data/site-data.js)."
        }
      },
      credits: "Chapter 02 Technical Copy: Team Sudarshan Manufacturing • Media Slot: Ready for CAD/workshop photo credits."
    },
    {
      id: "ch-03",
      num: "03",
      topic: "Propulsion",
      shortLabel: "PROPULSION",
      title: "Motors, ESCs & Propellers",
      subtitle: "Matching BLDC KV ratings, ESC amp headroom, and propeller pitch for efficient lift.",
      sections: [
        {
          heading: "BLDC Motors & KV Trade-Offs",
          paragraphs: [
            "Multirotors use brushless DC (BLDC) outrunner motors because spinning the outer magnetic bell maximizes torque at low speeds with minimal maintenance. Two primary specs define a motor: stator dimensions (e.g., 2212 means 22 mm stator diameter by 12 mm stator height) and the KV rating, which approximates unloaded RPM per applied volt.",
            "Lower-KV motors (around 700–980 KV) spin larger propellers (10–12 inches) at lower RPM for high hover efficiency and payload endurance. High-KV motors (2000+ KV) spin small 5-inch propellers rapidly for agile racing drones."
          ]
        },
        {
          heading: "ESCs & Propeller Matching",
          paragraphs: [
            "An Electronic Speed Controller (ESC) converts DC battery voltage into timed three-phase AC pulses to drive the BLDC motor windings. Always choose an ESC continuous current rating with at least 25–30% headroom above your motor's full-throttle bench current draw (for instance, pairing 40A ESCs with motors peaking around 20–25A).",
            "Propellers are labeled as Diameter × Pitch (such as 1045: 10-inch diameter, 4.5-inch pitch per revolution). Higher pitch moves more air per spin for faster climb, at the cost of higher current draw and motor heat."
          ],
          tip: {
            label: "Bench Safety",
            text: "Never install propellers during initial motor spin-direction checks or ESC calibration—attach small pieces of masking tape to the bare motor shafts to verify CW/CCW rotation safely."
          }
        }
      ],
      media: {
        image: {
          src: "",
          alt: "BLDC motor, ESC, and propeller propulsion chain",
          caption: "Figure 3.1 — Propulsion chain: LiPo power -> ESC -> BLDC motor -> CW/CCW propeller (add diagram in data/site-data.js)."
        },
        video: {
          youtubeUrl: "",
          caption: "Bench Thrust & ESC Calibration Walkthrough (add YouTube embed URL or ID in data/site-data.js)."
        }
      },
      credits: "Chapter 03 Technical Copy: Team Sudarshan Electronics & Avionics • Media Slot: Ready for bench-test media credits."
    },
    {
      id: "ch-04",
      num: "04",
      topic: "Avionics & Control",
      shortLabel: "AVIONICS",
      title: "Flight Controller, Firmware & Sensors",
      subtitle: "How Pixhawk hardware, ArduPilot/PX4 firmware, and sensor fusion keep a UAV stable.",
      sections: [
        {
          heading: "Inside the Flight Controller",
          paragraphs: [
            "A quadcopter is naturally unstable and cannot be balanced by human reflexes alone. The flight controller (such as a Pixhawk-class autopilot) runs a high-rate control loop that reads onboard sensors, estimates orientation and velocity, and updates motor commands hundreds of times per second.",
            "Open-source firmware stacks like ArduPilot and PX4 combine sensor measurements through an Extended Kalman Filter (EKF) so gyroscopic drift is corrected by accelerometers, magnetic north comes from a magnetometer, altitude comes from a barometer, and global position comes from GNSS/GPS."
          ],
          table: {
            headers: ["Onboard Sensor", "What It Measures", "Key Mounting Note"],
            rows: [
              ["IMU (Gyro + Accel)", "Angular rate & linear acceleration", "Isolate on vibration-damping pads aligned to frame nose"],
              ["Barometer", "Atmospheric pressure for altitude", "Shield with open-cell foam from prop wash & sunlight"],
              ["Magnetometer (Compass)", "Earth's magnetic heading", "Mount on elevated mast away from high-current PDB wires"],
              ["GPS / GNSS Receiver", "Latitude, longitude & ground speed", "Keep clear sky view above carbon plates"]
            ]
          },
          tip: {
            label: "Orientation Check",
            text: "Before any flight, verify in Mission Planner or QGroundControl that tilting the aircraft forward, right, and clockwise matches the virtual horizon and compass rose on screen."
          }
        }
      ],
      media: {
        image: {
          src: "",
          alt: "Flight controller sensor fusion and Pixhawk port layout",
          caption: "Figure 4.1 — Autopilot architecture and EKF sensor inputs (add diagram path in data/site-data.js)."
        },
        video: {
          youtubeUrl: "",
          caption: "Mission Planner Setup & Sensor Calibration Demo (add YouTube embed URL or ID in data/site-data.js)."
        }
      },
      credits: "Chapter 04 Technical Copy: Team Sudarshan Avionics • Media Slot: Ready for Mission Planner screenshot/video credits."
    },
    {
      id: "ch-05",
      num: "05",
      topic: "Power & Safety",
      shortLabel: "POWER",
      title: "Power System & Safety",
      subtitle: "LiPo cell chemistry, C-ratings, PDB/UBEC power rails, wire gauge, and kill-switch protection.",
      sections: [
        {
          heading: "LiPo Batteries, PDB & Clean Logic Rails",
          paragraphs: [
            "Lithium-Polymer (LiPo) batteries pack high energy density and high discharge rates into lightweight pouches. A 3S 4200mAh 30C pack contains three cells in series (3 × 3.7 V = 11.1 V nominal, 12.6 V fully charged) and can theoretically supply up to 4.2 Ah × 30C = 126 A continuously.",
            "From the battery's XT60/XT90 connector, a Power Distribution Board (PDB) or power module (such as a PM06) routes high-current DC directly to the four ESCs while stepping down a regulated, noise-filtered 5 V rail (via a BEC/UBEC) for the flight controller, receiver, and sensors."
          ]
        },
        {
          heading: "Wiring Gauge & Hardware Kill-Switch",
          paragraphs: [
            "Undersized wire gauges overheat and cause voltage sag under climb loads. Main battery leads typically use 12–14 AWG silicone wire, while ESC arms use 16–18 AWG. Just as critical is safety: competition aircraft incorporate both software fail-safes and a dedicated hardware remote kill-switch capable of cutting ESC power immediately in an emergency."
          ],
          tip: {
            label: "LiPo Discipline",
            text: "Never puncture, short-circuit, or over-discharge LiPo cells below 3.5 V per cell under load; store packs at ~3.8 V/cell in fire-retardant bags and always inspect puffing before charging."
          }
        }
      ],
      media: {
        image: {
          src: "",
          alt: "LiPo battery, PM06 power module, and hardware kill-switch wiring diagram",
          caption: "Figure 5.1 — High-current propulsion rail vs. regulated 5V avionics rail (add wiring diagram in data/site-data.js)."
        },
        video: {
          youtubeUrl: "",
          caption: "Soldering High-Current Harnesses & Kill-Switch Bench Test (add YouTube embed URL or ID in data/site-data.js)."
        }
      },
      credits: "Chapter 05 Technical Copy: Team Sudarshan Electronics • Media Slot: Ready for wiring diagram/video credits."
    },
    {
      id: "ch-06",
      num: "06",
      topic: "Comms & Flight",
      shortLabel: "COMMS",
      title: "Radio Control, Telemetry & Autonomy",
      subtitle: "2.4 GHz manual control, MAVLink ground-station links, FPV video, and waypoint missions.",
      sections: [
        {
          heading: "Dual-Link Command & Ground Control",
          paragraphs: [
            "Reliable UAV operations separate manual pilot override from autonomous mission telemetry. The pilot's RC transmitter (e.g., 2.4 GHz Skydroid H12 Pro) connects to the onboard receiver so a human safety pilot can take instant control in Stabilize or AltHold modes at any moment.",
            "Alongside RC control, a bidirectional MAVLink telemetry radio streams live battery voltage, GPS satellite lock, attitude, and flight-mode alerts to ground-station software like Mission Planner, enabling automated waypoint uploads, geofences, and real-time flight logging."
          ]
        },
        {
          heading: "FPV Video & Companion Computing",
          paragraphs: [
            "For remote inspection and payload targeting, an onboard camera and gimbal stream live video to the ground station while keeping antennas oriented cleanly within competition height rules. When missions require onboard computer vision or sensor analytics, a companion computer communicates with the flight controller over UART/MAVLink."
          ],
          tip: {
            label: "Fail-Safe First",
            text: "Test RC-loss and low-battery fail-safes on the bench (props off!) before field flights so the autopilot knows whether to Return-to-Launch (RTL) or Land cleanly."
          }
        }
      ],
      media: {
        image: {
          src: "",
          alt: "RC link, MAVLink telemetry, and FPV ground control station diagram",
          caption: "Figure 6.1 — Ground control station links: RC override, MAVLink telemetry, and FPV video (add diagram in data/site-data.js)."
        },
        video: {
          youtubeUrl: "",
          caption: "Autonomous Waypoint & Telemetry Link Demo (add YouTube embed URL or ID in data/site-data.js)."
        }
      },
      credits: "Chapter 06 Technical Copy: Team Sudarshan Avionics & SMDC • Media Slot: Ready for GCS/FPV media credits."
    },
    {
      id: "ch-07",
      num: "07",
      topic: "Comms & Flight",
      shortLabel: "FLIGHT",
      title: "Payloads, Tuning & First Flight Checklist",
      subtitle: "Payload CG discipline, basic PID intuition, and pre-flight verification before maiden hover.",
      sections: [
        {
          heading: "Payloads & Basic PID Tuning",
          paragraphs: [
            "Mission payloads—whether environmental air sensors, gimbals, solar-panel wipers, or precision drop latches—must be mounted rigidly without blocking downward airflow or shifting the center of gravity outside motor trim limits.",
            "PID (Proportional–Integral–Derivative) control loops govern how aggressively the drone corrects tilt errors. Too little gain feels sluggish and drifts in wind; excessive P or D gain causes rapid audible motor oscillations and hot ESCs. Start with conservative defaults and perform short low-altitude hovers to verify crisp, oscillation-free stops."
          ],
          table: {
            headers: ["Check Phase", "Mandatory Verification"],
            rows: [
              ["Mechanical", "All motor bolts, arm fasteners & prop nuts tight; zero loose wires near props"],
              ["Electrical", "Main LiPo voltage verified; kill-switch tested; no smoke/shorts on smoke-stopper"],
              ["Avionics", "Compass/IMU calibrated; GPS 3D lock; flight modes & RTL fail-safe confirmed"],
              ["Flight Area", "Clear perimeter, wind checked, safety pilot & spotter briefed before arming"]
            ]
          },
          tip: {
            label: "Maiden Hover Rule",
            text: "Never skip a tethered or waist-high Stabilize hover check after changing propellers, firmware parameters, or payload mass."
          }
        }
      ],
      media: {
        image: {
          src: "",
          alt: "Team Sudarshan pre-flight checklist and maiden hover setup",
          caption: "Figure 7.1 — Pre-flight inspection and maiden hover envelope (add field photo in data/site-data.js)."
        },
        video: {
          youtubeUrl: "",
          caption: "Maiden Hover & PID Verification Clip (add YouTube embed URL or ID in data/site-data.js)."
        }
      },
      credits: "Chapter 07 Technical Copy: Team Sudarshan Flight Crew • Media Slot: Ready for flight-test photo/video credits."
    }
  ],
  pageCredits: {
    heading: "Credits, Contributors & Attribution",
    body: "Written and maintained by Team Sudarshan (SVKM's NMIMS MPSTME, Mumbai) as an open onboarding curriculum for student aerospace and robotics engineers. Add photo, CAD diagram, and YouTube demonstration attributions here or per chapter in data/site-data.js."
  }
};

window.SPONSORS_DATA = {
  overview: "Building competition-grade autonomous UAVs requires precision avionics, high-discharge LiPo packs, carbon-fiber fabrication, and software toolchains. Team Sudarshan offers two distinct collaboration tracks: Financial Sponsorships (tier-based brand and event backing) and Technical Partnerships (in-kind hardware, fabrication, software, and R&D collaboration).",
  supportModes: [
    {
      kicker: "TRACK 01 • SPONSORSHIP",
      title: "Financial Sponsorship",
      cls: "cat-1",
      summary: "Monetary grants and tier-based brand sponsorship funding competition registration, airframe spares, travel logistics, and R&D for NIDAR 2026–27 and SPROS ISDC 2027.",
      examples: [
        "Title, Platinum, and Gold brand placement on aircraft & team jerseys",
        "Competition entry, travel, and field-deployment funding",
        "Dedicated showcase invites and post-competition impact reports"
      ],
      ctaLabel: "Open Sponsorship Inquiry",
      mailSubject: "[Sponsorship Inquiry] Financial Sponsorship - Team Sudarshan",
      mailBody: "Hello Team Sudarshan,\n\nWe would like to discuss a Financial Sponsorship (Title / Platinum / Gold).\n\nOrganization:\nContact Name:\nPreferred Tier / Scope:\n\nMessage:\n"
    },
    {
      kicker: "TRACK 02 • PARTNERSHIP",
      title: "Technical & In-Kind Partnership",
      cls: "cat-2",
      summary: "Direct collaborative support through flight hardware, composite fabrication, testing facilities, or engineering software licenses integrated straight into our UAV builds.",
      examples: [
        "LiPo batteries, Pixhawk flight controllers, ESCs & telemetry radios",
        "Carbon-fiber CNC routing, 3D printing materials & lab tooling",
        "CAD, PCB design, simulation licenses & technical mentorship"
      ],
      ctaLabel: "Open Partnership Inquiry",
      mailSubject: "[Sponsorship Inquiry] Technical / In-Kind Partnership - Team Sudarshan",
      mailBody: "Hello Team Sudarshan,\n\nWe would like to explore a Technical / In-Kind Partnership.\n\nOrganization:\nContact Name:\nHardware / Software / Fabrication Support:\n\nMessage:\n"
    }
  ],
  tiers: [
    {
      name: "Title Sponsor",
      badge: "FLAGSHIP SPONSORSHIP",
      cls: "cat-1",
      commitment: "Premier Financial Backing",
      deliverables: [
        "Primary co-branding on Deimos & NIDAR UAV canopies and team jerseys",
        "Featured sponsor spotlight on website, competition banners & pitch decks",
        "Full technical design review access & campus recruitment/workshop collaboration",
        "Dedicated social media & post-competition impact report"
      ]
    },
    {
      name: "Platinum Sponsor",
      badge: "MAJOR SPONSORSHIP",
      cls: "cat-3",
      commitment: "Core Platform Backing",
      deliverables: [
        "Prominent logo placement on UAV airframes, ground station & team apparel",
        "Website sponsor listing with direct link & technical brief mention",
        "Priority invite to MPSTME flight demos and annual showcase"
      ]
    },
    {
      name: "Gold Sponsor",
      badge: "SUBSYSTEM SPONSORSHIP",
      cls: "cat-4",
      commitment: "Subsystem R&D Backing",
      deliverables: [
        "Logo placement on competition pit banners & team website",
        "Acknowledgment in technical design reports & gallery media",
        "Quarterly R&D flight log updates"
      ]
    },
    {
      name: "Technical & In-Kind Partner",
      badge: "HARDWARE / LAB PARTNERSHIP",
      cls: "cat-2",
      commitment: "Equipment, Fabrication or Licenses",
      deliverables: [
        "Hardware/software credited directly in drone spec sheets & website",
        "Real-world field validation data & performance feedback from flight tests",
        "Partner recognition on team website and competition documentation"
      ]
    }
  ],
  brochure: {
    label: "Request Sponsorship Brochure",
    emailSubject: "[Sponsorship Inquiry] Brochure Request - Team Sudarshan",
    emailBody: "Hello Team Sudarshan,\n\nPlease share your 2026–27 Sponsorship & Partnership Brochure.\n\nOrganization:\nContact Name:\n\nThanks!",
    note: "Official 2026–27 Sponsorship & Partnership Deck is shared directly by our Core Leadership upon request."
  },
  contactEmail: "teamsudarshan.mpstme@gmail.com"
};

window.RECRUITMENT_DATA = {
  recruitmentOpen: true,
  openStatus: {
    badge: "RECRUITMENT OPEN • 2026–2027",
    headline: "BUILD. CODE. FLY WITH US.",
    summary: "Applications are open for motivated NMIMS MPSTME students across all years. No prior drone experience is required—bring curiosity, accountability, and the willingness to learn hands-on.",
    ctaLabel: "Submit Interest Form"
  },
  closedStatus: {
    badge: "RECRUITMENT PAUSED • OFF-CYCLE",
    headline: "NEXT INTAKE OPENING SOON",
    summary: "Our current competition roster is locked for active flight testing. Leave your details below to be notified first when the next induction cycle opens.",
    ctaLabel: "Join Notification Waitlist"
  },
  fresherNote: "Zero prior aerospace or drone-building experience is expected. First-year and second-year students start with guided assembly, ArduPilot Mission Planner labs, DipTrace/OpenSCAD workshops, and paired flight-line mentoring.",
  tracks: [
    {
      name: "Avionics",
      cls: "cat-1",
      focus: "Pixhawk, ArduPilot, Mission Planner & Autonomous Waypoints",
      skillsLearned: "Sensor calibration, PID tuning, MAVLink telemetry, flight-line safety."
    },
    {
      name: "Electronics",
      cls: "cat-2",
      focus: "DipTrace PCBs, Power Distribution, ESCs & Kill-Switch Hardware",
      skillsLearned: "Schematic capture, soldering high-current XT60/XT90 harnesses, LiPo safety."
    },
    {
      name: "Manufacturing",
      cls: "cat-3",
      focus: "OpenSCAD, AutoCAD, Carbon-Fiber & PETG 3D Fabrication",
      skillsLearned: "Structural CAD, weight optimization, payload mounts, rapid prototyping."
    },
    {
      name: "SMDC",
      cls: "cat-4",
      focus: "Python, C++, Computer Vision & Sensor Telemetry Pipelines",
      skillsLearned: "Companion-computer scripting, OpenCV detection, environmental data logging."
    }
  ],
  timeline: [
    {
      step: "01",
      title: "Application",
      detail: "Submit your basic details, academic year, and preferred subsystem track using the form below."
    },
    {
      step: "02",
      title: "Domain Task",
      detail: "Complete a beginner-friendly mini problem or research exercise tailored to your chosen track."
    },
    {
      step: "03",
      title: "Interview",
      detail: "Meet Core Leadership & Department Heads to discuss your approach, curiosity, and team commitment."
    }
  ]
};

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
