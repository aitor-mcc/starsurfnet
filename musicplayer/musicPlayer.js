//https://codepen.io/DEFKON_1/pen/KwPwrPW

let music = document.querySelector("#myMusic");
let poster = document.querySelector("#poster");
let name = document.querySelector(".name");
let singer = document.querySelector(".singer");
let date = document.querySelector(".date");

let back = document.querySelector(".fa-fast-backward");
let next = document.querySelector(".fa-fast-forward");
let ppBtn = document.querySelector(".play-pause-btn");

let progress = document.querySelector(".progress");
let currentTiming = document.querySelector(".current-time");
let durationTime = document.querySelector(".duration-time");

const songs = [
  {
    name: "愛情のけちんぼ",
    singer: "hi-posi",
    year: "1998",
    audio: "https://files.catbox.moe/reqe54.mp3"
  },
  {
    name: "school days",
    singer: "Shoji Meguro",
    year: "1996",
    audio: "https://files.catbox.moe/0t99ci.mp3"
  },
  {
    name: "LEASE",
    singer: "Takeshi Abo",
    year: "2003",
    audio: "https://files.catbox.moe/rdnozd.mp3"
  },
  {
    name: "GLIDE",
    singer: "cymbals",
    year: "2002",
    audio: "https://files.catbox.moe/rb4v09.mp3"
  },
  {
    name: "ROAD MOVIE",
    singer: "Sylvia55",
    year: "2001",
    audio: "https://files.catbox.moe/y1drzb.mp3"
  },
    {
    name: "drop",
    singer: "cornelius",
    year: "2002",
    audio: "https://files.catbox.moe/i94dh9.mp3"
  },
    {
    name: "WANDA WANDA",
    singer: "Katamari Damacy Sound Team",
    year: "2004",
    audio: "https://files.catbox.moe/qn5yci.mp3"
  },
    {
    name: "Last Train at 25 O'clock",
    singer: "lamp",
    year: "2004",
    audio: "https://files.catbox.moe/4u5g9y.mp3"
  },
    {
    name: "Feel the Pulse",
    singer: "COPTER4016882",
    year: "2001",
    audio: "https://files.catbox.moe/70js3e.mp3"
  },
  {
    name: "シノノメ",
    singer: "frenesi",
    year: "2010",
    audio: "https://files.catbox.moe/116hkb.mp3"
  }
];

let isPlaying = false;

const playAudio = () => {
  isPlaying = true;
  music.play();
};

const pauseAudio = () => {
  isPlaying = false;
  music.pause();
};

ppBtn.addEventListener("click", () => {
  const playIcon = ppBtn.querySelector(".fa-play");
  const pauseIcon = ppBtn.querySelector(".fa-pause");
  if (isPlaying) {
    pauseAudio();
    playIcon.style.display = "inline";
    pauseIcon.style.display = "none";
  } else {
    playAudio();
    playIcon.style.display = "none";
    pauseIcon.style.display = "inline";
  }
});

const loadSongs = (song) => {
  name.innerText = song.name;
  singer.innerText = song.singer;
  date.innerText = song.year;
  poster.src = song.poster;
  music.src = song.audio;
};

let songIndex = 0;

const nextSong = () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSongs(songs[songIndex]);
  playAudio();
};

const prevSong = () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSongs(songs[songIndex]);
  playAudio();
};

next.addEventListener("click", nextSong);
back.addEventListener("click", prevSong);

music.addEventListener("timeupdate", (event) => {
  const { currentTime, duration } = event.srcElement;
  let current = (currentTime / duration) * 100;
  progress.style.width = current + "%";

  let min_duration = Math.floor(duration / 60);
  let sec_duration = Math.floor(duration % 60);
  durationTime.innerText = duration
    ? `${min_duration}:${sec_duration < 10 ? "0" + sec_duration : sec_duration}`
    : "0:00";

  let min_current = Math.floor(currentTime / 60);
  let sec_current = Math.floor(currentTime % 60);
  currentTiming.innerText = `${min_current}:${
    sec_current < 10 ? "0" + sec_current : sec_current
  }`;
});

music.addEventListener("ended", nextSong);

window.addEventListener("load", () => {
  loadSongs(songs[songIndex]);
});
