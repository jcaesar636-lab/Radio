const tracks = [
  { name: 'Sunset Drive', artist: 'SoundHelix', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { name: 'Night Runner', artist: 'SoundHelix', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { name: 'Open Road', artist: 'SoundHelix', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];
let idx = 0, playing = false;
const audio = document.getElementById('audio');
const vinyl = document.getElementById('vinyl');
const fill = document.getElementById('fill');
const cur = document.getElementById('cur');

function format(sec) {
  sec = Math.max(0, Math.floor(sec));
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}

function load(i, autoplay) {
  idx = i;
  const t = tracks[i];
  document.querySelector('.track-name').textContent = t.name;
  document.querySelector('.artist').textContent = t.artist;
  document.querySelectorAll('.time')[1].textContent = '0:00';
  fill.style.width = '0%';
  cur.textContent = '0:00';
  audio.src = t.src;
  if (autoplay) { audio.play(); }
}

function togglePlay() {
  if (audio.paused) { audio.play(); } else { audio.pause(); }
}

function setPlayingUI(isPlaying) {
  playing = isPlaying;
  vinyl.classList.toggle('spinning', playing);
  document.getElementById('play-icon').innerHTML = playing
    ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'
    : '<polygon points="5 3 19 12 5 21 5 3"/>';
}

audio.addEventListener('play', () => setPlayingUI(true));
audio.addEventListener('pause', () => setPlayingUI(false));
audio.addEventListener('ended', () => next(true));

audio.addEventListener('loadedmetadata', () => {
  document.querySelectorAll('.time')[1].textContent = format(audio.duration);
});

audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  fill.style.width = (audio.currentTime / audio.duration * 100) + '%';
  cur.textContent = format(audio.currentTime);
});

function next(autoplay) { load((idx + 1) % tracks.length, autoplay !== undefined ? autoplay : playing); }
function prev() { load((idx - 1 + tracks.length) % tracks.length, playing); }

function seek(e) {
  if (!audio.duration) return;
  const rect = e.currentTarget.getBoundingClientRect();
  const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  audio.currentTime = pct * audio.duration;
}

function toggleLike() { document.getElementById('like').classList.toggle('liked'); }
function setVol(v) { audio.volume = v / 100; }

setVol(70);
load(0, false);
