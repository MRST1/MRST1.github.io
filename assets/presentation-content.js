/* Add or remove entries here. Paths are relative to sections/presentations.html.
   embedUrl: use the src URL from PowerPoint for the web's iframe embed code.
   Optional links: [{label: 'Download slides', url: '../assets/deck.pdf'}, ...]
   Thumbnail images are loaded on the page; the embed is loaded only on click.
   The three entries below are sample content, not the author's actual decks. */
window.portfolioPresentations = [
  {
    title: 'Multi-agent Robotics',
    summary: 'Sample presentation · Coordination and exploration',
    description: 'Example of how a research presentation could be introduced on this page. Replace this text with the abstract or a short explanation of your own work.',
    image: '../assets/swarm.svg',
    embedUrl: '../assets/sample-viewer.html?deck=swarm',
    links: [], sample: true
  },
  {
    title: 'Computer Vision & Gaze Tracking',
    summary: 'Sample presentation · Perception and calibration',
    description: 'Example of a presentation about computer vision. Replace this with your own slides, title and description.',
    image: '../assets/eyemage.svg',
    embedUrl: '../assets/sample-viewer.html?deck=vision',
    links: [], sample: true
  },
  {
    title: 'Robot Simulation & Control',
    summary: 'Sample presentation · Modeling and control',
    description: 'Example of a technical talk about robot simulation. Replace the sample viewer with your PowerPoint embed URL.',
    image: '../assets/burt.svg',
    embedUrl: '../assets/sample-viewer.html?deck=robot',
    links: [], sample: true
  }
];
