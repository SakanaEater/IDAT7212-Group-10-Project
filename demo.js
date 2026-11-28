// After adding demo.mp4 beside index.html, set this to "./demo.mp4".
const demoSource = "./demo.mp4";
const video = document.querySelector("#demo-video");
const status = document.querySelector("#video-placeholder");
const cover = document.querySelector(".media-cover");

if (demoSource) {
  video.addEventListener("error", () => {
    video.hidden = true;
    cover.hidden = false;
    status.querySelector("strong").textContent = "Video temporarily unavailable";
    status.querySelector("span").textContent = "Please try again later.";
    status.hidden = false;
  });
  video.src = demoSource;
  cover.hidden = true;
  status.hidden = true;
  video.hidden = false;
}
