/*
  PORTFOLIO CONTENT — THE ONE FILE TO EDIT
  -----------------------------------------
  This is ordinary JavaScript data: change text inside quotes, save, refresh Safari.
  Image paths are relative to the WEBSITE ROOT (the folder containing index.html).
  Put your own .webp/.jpg/.png/.svg files in assets/uploads/, then point image to them.
  You can use an https:// URL for an image, link, or presentation embed instead.

  Links: { label: 'GitHub', url: 'https://...' }
  Unfinished links: { label: 'Demo', placeholder: true }
  Presentation embed: embedUrl: 'https://...iframe-embed-src...'

  Keep the project IDs (burt, joby, etc.) unchanged; you may edit everything else.
  Use single or double quotes; escape an apostrophe in a single-quoted string with \\'.
*/
window.PORTFOLIO_CONTENT = {
  site: {
    name: 'Mateen Sharif',
    initials: 'MS',
    browserTitle: 'Portfolio',
    projectsHeading: 'PROJECTS',
    projectsIntro: 'A review of some of the work I’ve done across medical robotics, swarm design, aeronautics, and other areas.',
    skipLabel: 'Skip to content',
    nav: { projects: 'Projects', resources: 'Resources', github: 'GitHub ↗' },
    githubUrl: 'https://github.com/MRST1',
    footer: 'Mateen Sharif · Engineering portfolio',
    backLabel: '← Back to portfolio',
    presentationHeading: 'PRESENTATIONS',
    presentationIntro: 'Research talks, technical presentations and slide decks. Select a tile to open the presentation.',
    labels: {
      samplePresentation: 'Sample presentation',
      presentation: 'Presentation',
      noEmbed: 'No presentation embed has been configured yet.',
      openPresentation: 'Open presentation separately',
      sampleNote: 'Local sample viewer — not an actual PowerPoint deck.',
      presentationNote: 'If the embedded viewer is blocked, try opening the presentation separately.',
      placeholderNote: 'Dashed buttons are temporary links until the real destinations are added.',
      linkPlaceholderTitle: 'Link to be added',
      linkPlaceholderCategory: 'Local demo · Placeholder destination',
      linkPlaceholderDescription: 'This button works, but its final destination has not been supplied yet. Replace the placeholder with the real repository, demo, paper or other URL in assets/site-content.js.'
    },
    // Preserved for the optional local example viewer (not used by the six live decks).
    sampleViewer: {
      eyebrow: 'Portfolio · Local sample',
      intro: 'A local sample to test the embedded presentation experience.',
      overviewTitle: 'Presentation overview',
      overviewText: 'Replace the sample with your own PowerPoint embed URL. The viewer will open only when a visitor selects a tile.',
      closingTitle: 'Thank you',
      closingText: 'This is a demonstration of the website interface, not a finished research slide deck.',
      previousButton: '← Previous',
      nextButton: 'Next →'
    }
  },

  // Change order by moving IDs in this list.
  projectOrder: ['burt', 'joby', 'planet', 'eyemage', 'swarm', 'remediation'],

  projects: {
    burt: {
      title: 'Physical Therapy Arm',
      category: 'BURT · Robotics simulation & AR',
      image: 'assets/uploads/burt-ar-photo.webp', // Thumbnail on the homepage
      expandedImage: '',       // Optional separate image in the expanded tile; blank = same as image
      imageAlt: 'iPhone augmented-reality demo of the BURT robotic arm positioned beside a person, with the support cuff aligned to the arm.',
      description: 'Modeling human-robot interaction with the Burt physical therapy platform, with kinematic solutions for tracking the included human model and an AR simulation to follow a human arm with real-time IK.',
      tags: ['ROS 1', 'Gazebo', 'MoveIt', 'Swift / ARKit', 'Human-Robot Interaction'],
      links: [{ label: 'GitHub', url: 'https://github.com/MRST1/burt-phystherapy' }, { label: 'Demo', url: 'projects/burt.html#demo' }],
      demoVideo: { title: "Forearm tracking test", src: 'assets/videos/burt-arm-tracking.mp4', poster: 'assets/videos/burt-cover.webp', description: "For this demo, I took the STL model from my RViz and Gazebo sims and used ARKit to have it follow my arm in the real world with a virtually-placed Burt robot. App written in Swift." },
      detail: {
        intro: 'A portfolio entry for the physical therapy robot simulation and camera-based AR tracking demo.',
        sections: [
          { heading: 'Technologies', body: 'ROS 1, Gazebo, MoveIt, Swift / ARKit, Human-Robot Interaction', link: { label: 'View repository ↗', url: 'https://github.com/MRST1/burt-phystherapy' } },
          { heading: 'Tracking demonstration', body: 'The embedded video records the iPhone AR forearm-tracking test, showing the virtual robotic arm and support cuff following the participant’s pose.' }
        ],
        note: 'Recorded AR tracking test; the robot shown is a visualization, not footage of a physical robot.'
      }
    },
    eyemage: {
      title: 'EyeMage Calibrated Tracker', category: 'Computer vision · Eye tracking', image: 'assets/eyemage.svg', expandedImage: '', imageAlt: '',
      description: 'Eye-tracking ML algorithm with user calibration. Intended to allow autonomous driving policies to benefit from incorporating data about where the driver is looking.',
      tags: ['Computer vision', 'Machine learning', 'Gaze calibration'],
      links: [{ label: 'GitHub', url: 'https://github.com/MRST1/Eyemage' }, { label: 'Paper', url: 'papers/eyemage-research-paper.pdf' }],
      detail: {
        intro: 'A portfolio entry for calibrated gaze estimation and eye tracking.',
        sections: [{ heading: 'Technologies', body: 'Computer vision, machine learning, gaze calibration' }, { heading: 'Planned page content', body: 'Add the model architecture, evaluation results and tracking visuals.' }],
        note: 'Layout preview · Artwork and content are placeholders for the finished portfolio.'
      }
    },
    remediation: {
      title: 'Environmental Remediation Robot', category: 'Robotics · Environmental applications', image: 'assets/uploads/testudrone-minimal-v2.svg', expandedImage: '', imageAlt: 'Minimalist top-down SVG diagram of the two-body Testudrone robot, with paired origami actuators, front gripper, inward-facing sensor, and recessed rear wheel.',
      description: 'Legged platform with a central grasper and front jaw mechanism. Built with 3D printed design and joinery inspired by Japanese woodworking  (指物) and pneumatic origami muscles.',
      tags: ['Soft Robotics', '3D Printing'],
      links: [{ label: 'GitHub', url: 'https://github.com/MRST1/Testudrone' }, { label: 'Paper', url: 'papers/testudrone-final-report.pdf' }],
      detail: {
        intro: 'A portfolio entry for the environmental remediation robot.',
        sections: [{ heading: 'Technologies', body: 'Soft Robotics, 3D Printing' }, { heading: 'Planned page content', body: 'Add the robot design, project goals, methods and results.' }],
        note: 'Layout preview · Artwork and content are placeholders for the finished portfolio.'
      }
    },
    swarm: {
      title: 'Swarm Management Algorithms', category: 'Multi-agent robotics · Autonomy', image: 'assets/swarm.svg', expandedImage: '', imageAlt: '',
      description: 'Multi-agent exploration and swarm management algorithms, including MARStiP and AMaML. The project explores how individual agents coordinate and make decisions in simulated environments.',
      tags: ['Multi-agent simulation', 'Planning', 'Distributed coordination'],
      // Unlike the other homepage projects, this tile opens into two independent cards.
      // The visual editor has a separate section for each card's text and links.
      subprojects: [
        {
          id: 'marstip',
          title: 'MARStiP',
          category: 'Camera-based exploration · Stigmergy',
          description: 'Sound-based stigmergic algorithm designed for efficient search and rescue in random environments.',
          tags: ['Multi-agent exploration', 'Pygame', 'Stigmergy'],
          links: [
            { label: 'GitHub', url: 'https://github.com/MRST1/MARStiP_Mod' },
            { label: 'Paper', url: 'papers/marstip-research-paper.pdf' }
          ]
        },
        {
          id: 'amaml',
          title: 'AMaML',
          category: 'Adaptive Multi-Agent Motion Learning',
          description: 'A new approach to drone traffic segregation in aerial environments, with closer physical modeling to real systems.',
          tags: ['Python', 'Adaptive policies', 'Swarm simulation'],
          links: [
            { label: 'Demo', url: 'demos/amaml/index.html' },
            { label: 'GitHub', url: 'https://github.com/MRST1/AMaML_Mod' }
          ]
        }
      ],
      detail: {
        intro: 'MARStiP and AMaML are separate multi-agent research projects, presented together on the homepage.',
        sections: [{ heading: 'Technologies', body: 'Multi-agent simulation, planning, coordination' }, { heading: 'Planned page content', body: 'Add experiment visuals, algorithm overview and comparison results.' }],
        note: 'Layout preview · Artwork and content are placeholders for the finished portfolio.'
      }
    },
    joby: {
      title: 'Joby eVTOL Sim', category: 'Aerial robotics · Flight simulation', image: 'assets/uploads/joby-edwards-afb.webp', expandedImage: '', imageAlt: 'Real Joby electric vertical takeoff and landing aircraft parked at Edwards Air Force Base; reference photograph, not a simulation screenshot.',
      imageCredit: 'Reference photo: U.S. Air Force / Harlan Huntington · Edwards AFB',
      imageCreditUrl: 'https://www.edwards.af.mil/News/Photos/igphoto/2003310303/',
      description: 'A flight controller for the Joby eVTOL air taxi exploring vectored thrust, thrust allocation and flight control. The recorded demo shows the hover routine.',
      tags: ['ROS 2', 'Gazebo', 'Thrust allocation', 'Flight control'],
      links: [{ label: 'GitHub', url: 'https://github.com/MRST1/jobyS4' }, { label: 'Demo', url: 'projects/joby.html#demo' }],
      demoVideo: { title: "Hover demonstration", src: 'assets/videos/joby-hover.mp4', poster: 'assets/videos/joby-cover.webp', description: "A simple hover and yaw test. The dynamic mixer table automatically calculates the solution for rotor tilt angles and thrusts. It didn't make sense for me to have the rotors slowing down asymptotically forever after being powered down, so I implemented a static friction element to bring the rotors to a stop." },
      detail: {
        intro: 'A portfolio entry for a Joby-inspired eVTOL flight simulation.',
        sections: [{ heading: 'Technologies', body: 'ROS 2, Gazebo, thrust allocation, flight control' }, { heading: 'Recorded hover test', body: 'The embedded footage shows the Gazebo simulator running the hover routine. Other flight modes are implemented in the project but are not demonstrated in this recording.' }],
        note: 'This recording covers hover only; it does not demonstrate the straight-flight, braking, or landing sequence.'
      }
    },
    planet: {
      title: 'Planet Generator', category: 'Procedural generation · Simulation', image: 'assets/uploads/planet-world-photo.webp', expandedImage: '', imageAlt: 'Close-up of a low-poly generated planet, showing mountains, forests, river, ice cap, and a colorful built environment.',
      description: 'A procedural planet and world generator exploring terrain generation on a spherical mesh. Four hand-selected example worlds can now be explored in the interactive viewer.',
      tags: ['Blender', 'Procedural terrain', 'Mesh generation', 'Algorithms'],
      links: [{ label: 'GitHub', url: 'https://github.com/MRST1/planetGen' }, { label: 'Demo', url: 'demos/planet/index.html' }],
      detail: {
        intro: 'A portfolio entry for procedural planet and world generation.',
        sections: [{ heading: 'Technologies', body: 'Blender, procedural terrain, mesh generation, algorithms' }, { heading: 'Planned page content', body: 'Add interactive examples, generation parameters and design explanation.' }],
        note: 'Layout preview · Artwork and content are placeholders for the finished portfolio.'
      }
    }
  },

  resourceOrder: ['presentations', 'guides', 'demos'],
  resources: {
    presentations: {
      title: 'Presentations', heading: 'PRESENTATIONS', caption: 'Research & slides', category: 'Slides & research',
      image: 'assets/presentations.svg', expandedImage: '', imageAlt: '',
      description: 'A collection of technical presentations, research talks and slide decks.', tags: [],
      destination: 'sections/presentations.html', // This tile opens the dedicated presentation page
      links: [{ label: 'Browse presentations', url: 'sections/presentations.html' }, { label: 'Featured presentation', placeholder: true }]
    },
    guides: {
      title: 'Guides', heading: 'GUIDES', caption: 'Notes & tutorials', category: 'Technical notes & tutorials',
      image: 'assets/guides.svg', expandedImage: '', imageAlt: '',
      description: '', tags: [],
      fallbackDestination: 'guides/3d-printed-joints.html', // With JavaScript off, open the first article rather than a landing page.
      links: [
        { label: '3D printed joints', url: 'guides/3d-printed-joints.html' },
        { label: 'World gen', url: 'guides/world-generation.html' },
        { label: 'Scripter guide', url: 'guides/scripter.html' }
      ],
      detail: {
        intro: 'A collection of practical technical guides and write-ups.',
        sections: [{ heading: 'Collection', body: 'Guide library' }, { heading: 'Content to add', body: 'Add your 3D printing guides, world generation write-up and other tutorials.' }],
        note: 'Layout preview · Artwork and content are placeholders for the finished portfolio.'
      }
    },
    demos: {
      title: 'Demos', heading: 'DEMOS', caption: 'Interactive work & videos', category: 'Interactive work & videos',
      image: 'assets/demos.svg', expandedImage: '', imageAlt: '', fallbackDestination: 'sections/demos.html',
      description: '', tags: [],
      links: [
        { label: 'Arm tracking video', url: 'projects/burt.html' },
        { label: 'Joby hover video', url: 'projects/joby.html' },
        { label: 'AMaML simulation', url: 'demos/amaml/index.html' },
        { label: 'Planet world viewer', url: 'demos/planet/index.html' }
      ],
      detail: {
        intro: 'A place for interactive experiments and short project demonstrations.',
        sections: [{ heading: 'Collection', body: 'Demo library' }, { heading: 'Content to add', body: 'Add playable simulations, recorded footage and links to interactive projects.' }],
        note: 'Layout preview · Artwork and content are placeholders for the finished portfolio.'
      }
    }
  },

  // Presentations are edited in the graphical editor or in this file.
  // Each Google Slides iframe is created only when its tile is opened.
  presentations: [
    {
        "title": "Cooperative Object Transport for Multi-Agent Systems",
        "summary": "Light-guided cooperative object transport",
        "description": "Discussion of project guiding a robotic swarm to move an object to a goal destination by using a reference light source in the environment.",
        "image": "assets/slides/cooperative-transport.svg",
        "imageAlt": "Diagram of multiple robots transporting an object toward a reference light.",
        "embedUrl": "https://docs.google.com/presentation/d/e/2PACX-1vRaUb-Y6R0YiZxVHOv_oSV7PwBXlcFspZaOCMtQG2PXLa8A0yDggLXTYih94x9DSA/pubembed?start=false&loop=false&delayms=5000",
        "links": [],
        "sample": false
    },
    {
        "title": "Swarm Segregation",
        "summary": "Three-state behavior for two-wheeled robots",
        "description": "Presentation reviewing research for segregating a number of two-wheeled robots by assigning a simple three-state behavioral system to wheel movement.",
        "image": "assets/slides/swarm-segregation.svg",
        "imageAlt": "Diagram of two colored groups of small wheeled robots separating.",
        "embedUrl": "https://docs.google.com/presentation/d/e/2PACX-1vTmqwvt6cQIofDjxh-fEEB00oddO0r3coGxf96WBcVrtuNzkrH3PFe06-z4omb_2A/pubembed?start=false&loop=false&delayms=3000",
        "links": [],
        "sample": false
    },
    {
        "title": "Research Review: RRT for Narrow Passages",
        "summary": "Sampling-based motion planning through tight spaces",
        "description": "Presentation reviewing research for an RRT variant intended to let exploration trees make their way more easily through environments with narrow passages that would normally prevent traversal.",
        "image": "assets/slides/rrt-narrow-passages.svg",
        "imageAlt": "Exploration tree threading through a narrow passage between obstacles.",
        "embedUrl": "https://docs.google.com/presentation/d/e/2PACX-1vSah7l4FtX_8OGkus4tfsB5NXKDaKbwiocTyLV3Q-OE-yPNlC5VXa0Ht7IHU5mT7RZyMTvgtjhbXG0N/pubembed?start=false&loop=false&delayms=3000",
        "links": [],
        "sample": false
    },
    {
        "title": "Ant Pheromone Trails",
        "summary": "Foraging, bifurcation, and equilibrium behavior",
        "description": "A review of the control diagram and mathematical breakdowns behind how ants forage for food and establish links to other locations, discussing bifurcation behavior and equilibrium solutions.",
        "image": "assets/slides/ant-pheromone.svg",
        "imageAlt": "Branching pheromone trail linking an ant colony to a food location.",
        "embedUrl": "https://docs.google.com/presentation/d/e/2PACX-1vTTQhcXiRi3RU_AO_4vEDs69zCWILBzJX_ZI4pYO3a7Z1ckPIMxSVs4MMfIW79Ya1UyY_vSpUjs1eP2/pubembed?start=false&loop=false&delayms=3000",
        "links": [],
        "sample": false
    },
    {
        "title": "Discussion: MEMS Systems for Environmental Remediation",
        "summary": "Micropump design for monitoring and remediation",
        "description": "A breakdown of the design and practical considerations behind using micropump systems as part of devices for environmental monitoring and remediation.",
        "image": "assets/slides/mems-remediation.svg",
        "imageAlt": "Schematic illustration of a MEMS micropump with inlet and outlet channels.",
        "embedUrl": "https://docs.google.com/presentation/d/e/2PACX-1vT48OSNrXGjurbBa9zQHXDW_9_fHEikz8ehozvLWswn0gmWXEcD2iUcA0IYJMPux-4ovCW26Z3Sq2i4/pubembed?start=false&loop=false&delayms=3000",
        "links": [],
        "sample": false
    },
    {
        "title": "Technical Breakdown: ARGoS Swarm Simulation Engine",
        "summary": "Multi-robot simulation engine architecture",
        "description": "A deep dive into the technical design and considerations behind the ARGoS engine. As a side note, the bones of the ARGoS system serve as the foundation I use for my own simulation engines when I’m working with Python.",
        "image": "assets/slides/argos-engine.svg",
        "imageAlt": "Architecture diagram of simulation modules connected to a field of swarm robots.",
        "embedUrl": "https://docs.google.com/presentation/d/e/2PACX-1vRGv3cMc1qz3Pvp8kuM619xKGlTFb42QmkEuSddE1qDUcdORzuMUlvkjyJ1eZgR3OChkwsWmrTLYttl/pubembed?start=false&loop=false&delayms=3000",
        "links": [],
        "sample": false
    }
]

};
