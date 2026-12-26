const sections = Array.from(document.querySelectorAll("header nav a[href^='#']"), link => ({
  link,
  section: document.querySelector(link.hash)
}));

function updateNavigation() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atEnd ? sections.at(-1) :
    sections.filter(({ section }) => section.getBoundingClientRect().top <= 100).at(-1);
  for (const item of sections) {
    if (item === current) item.link.setAttribute("aria-current", "location");
    else item.link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();
window.addEventListener("hashchange", updateNavigation);

for (const video of document.querySelectorAll(".player video")) {
  const play = document.createElement("button");
  play.setAttribute("aria-label", "Play " + video.getAttribute("aria-label"));
  video.after(play);
  video.controls = false;

  function restorePreview() {
    video.controls = false;
    video.load();
    play.hidden = false;
  }

  play.addEventListener("click", async () => {
    play.hidden = true;
    video.controls = true;
    video.focus();
    try {
      await video.play();
    } catch {
      video.controls = true;
    }
  });
  video.addEventListener("play", () => {
    for (const other of document.querySelectorAll("video")) {
      if (other !== video) other.pause();
    }
  });
  video.addEventListener("ended", restorePreview);
}
