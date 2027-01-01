
function placeholderImage(label, from, to) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>
    </linearGradient></defs>
    <rect width="1600" height="900" fill="url(#g)"/>
    <circle cx="1280" cy="180" r="340" fill="#fff" opacity=".10"/>
    <circle cx="240" cy="820" r="260" fill="#fff" opacity=".08"/>
    <text x="800" y="480" text-anchor="middle" font-family="system-ui, sans-serif"
      font-size="96" font-weight="700" fill="#fff">${label}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const PROJECTS = [
  {
    id: "Spaghettified",
    title: "Spaghettified",
    summary: "Take on a journey to different blackholes to experience the effect of time dilation and outlive the Universe.",
    image:"Images/Spaghettified.png",
    tags: ["Game", "Visualization"],
    liveUrl: "https://ankitlabs.fyi/Spaghettified/",
    githubUrl: "https://github.com/ankitlabs-fyi/Spaghettified",
    openDirectly:true,
  },
  
];
