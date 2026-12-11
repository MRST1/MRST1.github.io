/* Edit the descriptions, image paths and two links below. Relative paths work on GitHub Pages.
   Set placeholder: true for an unfinished destination; remove it when supplying the real URL.
   A placeholder link opens a clearly labeled local page, not an invented external URL. */
window.portfolioTiles = {
  burt: {
    title: 'Physical therapy sim', category: 'BURT · Robotics simulation & AR', image: 'assets/burt.svg',
    description: 'A simulation of a physical therapy robot and an iPhone AR demonstration that tracks a human forearm. The robot uses inverse kinematics to align its support cuff with the forearm as the subject moves.',
    tags: ['ROS 2', 'Gazebo', 'MoveIt', 'Swift / ARKit'],
    links: [{label: 'GitHub', url: 'https://github.com/MRST1/burt-modelling'}, {label: 'Demo', placeholder: true}]
  },
  eyemage: {
    title: 'EyeMage Calibrated Tracker', category: 'Computer vision · Eye tracking', image: 'assets/eyemage.svg',
    description: 'Calibrated gaze estimation using a learned model and gaze calibration. This entry will describe the model architecture, evaluation results and tracking visuals.',
    tags: ['Computer vision', 'Machine learning', 'Gaze calibration'],
    links: [{label: 'GitHub', placeholder: true}, {label: 'Paper', placeholder: true}]
  },
  remediation: {
    title: 'Environmental Remediation Robot', category: 'Robotics · Environmental applications', image: 'assets/remediation.svg',
    description: 'An environmental robotics project. The final entry will cover the robot design, intended application, development process and results.',
    tags: ['Robotics', 'Environmental applications'],
    links: [{label: 'GitHub', placeholder: true}, {label: 'Demo', placeholder: true}]
  },
  swarm: {
    title: 'Swarm Management Algorithms', category: 'Multi-agent robotics · Autonomy', image: 'assets/swarm.svg',
    description: 'Multi-agent exploration and swarm management algorithms, including MARStiP and AMaML. The project explores how individual agents coordinate and make decisions in simulated environments.',
    tags: ['Multi-agent simulation', 'Planning', 'Distributed coordination'],
    links: [{label: 'GitHub', placeholder: true}, {label: 'Demo', placeholder: true}]
  },
  joby: {
    title: 'Joby eVTOL Sim', category: 'Aerial robotics · Flight simulation', image: 'assets/joby.svg',
    description: 'A Joby-inspired electric vertical takeoff and landing aircraft simulation exploring vectored thrust, thrust allocation and flight control. The final entry will include the vehicle model and flight footage.',
    tags: ['Gazebo', 'Thrust allocation', 'Flight control'],
    links: [{label: 'GitHub', placeholder: true}, {label: 'Demo', placeholder: true}]
  },
  planet: {
    title: 'Planet Generator', category: 'Procedural generation · Simulation', image: 'assets/planet.svg',
    description: 'A procedural planet and world generator exploring terrain generation on a spherical mesh. The project will showcase generated worlds, adjustable parameters and the algorithms behind them.',
    tags: ['Procedural terrain', 'Mesh generation', 'Algorithms'],
    links: [{label: 'GitHub', placeholder: true}, {label: 'Demo', placeholder: true}]
  },
  presentations: {
    title: 'Presentations', category: 'Slides & research', image: 'assets/presentations.svg',
    description: 'A collection of technical presentations, research talks and slide decks.', tags: [],
    links: [{label: 'Browse presentations', url: 'sections/presentations.html'}, {label: 'Featured presentation', placeholder: true}]
  },
  guides: {
    title: 'Guides', category: 'Technical notes & tutorials', image: 'assets/guides.svg',
    description: 'Practical guides and technical write-ups, including 3D printing and procedural world generation.', tags: [],
    links: [{label: 'Browse guides', url: 'sections/guides.html'}, {label: 'Featured guide', placeholder: true}]
  },
  demos: {
    title: 'Demos', category: 'Interactive work & videos', image: 'assets/demos.svg',
    description: 'A collection of recorded demonstrations, interactive simulations and experiments.', tags: [],
    links: [{label: 'Browse demos', url: 'sections/demos.html'}, {label: 'Featured demo', placeholder: true}]
  }
};
