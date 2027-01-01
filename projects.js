/*
  All of your projects live here. To add one, copy a block and edit it.

  id        unique, URL-friendly (used in project.html?id=...)
  image     a relative path such as "images/my-project.jpg", or a full URL
  liveUrl   optional: delete it or leave "" to hide the button
  githubUrl optional: same as above
  content   HTML for the write-up (your own trusted HTML only)
*/

// Generates a simple placeholder thumbnail, so no image files are needed yet.
// Delete this once every project has a real image.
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
    image:"images/Spaghettified.png",
    tags: ["Game", "Visualization"],
    liveUrl: "https://ankitlabs-fyi.github.io/Spaghettified/",
    githubUrl: "https://github.com/ankitlabs-fyi/Spaghettified",
    openDirectly:true,
  },
  
];
