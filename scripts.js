// Video Section Interactions
const videoSection = document.getElementById('video-section');
const video = document.getElementById('video');
const playIcon = document.getElementById('play-icon');

// Play/Pause Video on Click
videoSection.addEventListener('click', () => {
  if (video.paused) {
    video.play();
    videoSection.classList.remove('paused');
  } else {
    video.pause();
    videoSection.classList.add('paused');
  }
});

// Add 'paused' class when the video is paused
video.addEventListener('pause', () => {
  videoSection.classList.add('paused');
});

// Remove 'paused' class when the video is playing
video.addEventListener('play', () => {
  videoSection.classList.remove('paused');
});
