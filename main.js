const video = document.getElementById("video");
const play = document.getElementById("play");
const back = document.getElementById("back");
const forward = document.getElementById("forward");
const restart = document.getElementById("restart");
const progress = document.getElementById("progress");
const time = document.getElementById("time");
const speed = document.getElementById("speed");
const volume = document.getElementById("volume");
const mute = document.getElementById("mute");
const full = document.getElementById("full");

function formatTime(sec) {
  if (isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

play.addEventListener("click", () =>
  video.paused ? video.play() : video.pause()
);
video.addEventListener("play", () => (play.textContent = "Pause"));
video.addEventListener("pause", () => (play.textContent = "Play"));

back.addEventListener(
  "click",
  () => (video.currentTime = Math.max(0, video.currentTime - 10))
);
forward.addEventListener(
  "click",
  () => (video.currentTime = Math.min(video.duration, video.currentTime + 10))
);
restart.addEventListener("click", () => (video.currentTime = 0));

video.addEventListener("loadedmetadata", () => {
  progress.max = video.duration;
  time.textContent = `${formatTime(video.currentTime)} / ${formatTime(
    video.duration
  )}`;
});
video.addEventListener("timeupdate", () => {
  progress.value = video.currentTime;
  time.textContent = `${formatTime(video.currentTime)} / ${formatTime(
    video.duration
  )}`;
});
progress.addEventListener("input", () => (video.currentTime = progress.value));

speed.addEventListener(
  "change",
  () => (video.playbackRate = parseFloat(speed.value))
);
volume.addEventListener("input", () => {
  video.volume = volume.value;
  mute.textContent = video.volume == 0 ? "Unmute" : "Mute";
});
mute.addEventListener("click", () => {
  video.muted = !video.muted;
  mute.textContent = video.muted ? "Unmute" : "Mute";
});
full.addEventListener("click", () => {
  if (!document.fullscreenElement) video.requestFullscreen();
  else document.exitFullscreen();
});
