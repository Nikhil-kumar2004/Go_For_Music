function initMusicPlayer(songsList) {
  const prevButton = document.getElementById("prev");
  const nextButton = document.getElementById("next");
  const repeatButton = document.getElementById("repeat");
  const shuffleButton = document.getElementById("shuffle");
  const audio = document.getElementById("audio");
  const songImage = document.getElementById("song-image");
  const songName = document.getElementById("song-name");
  const songArtist = document.getElementById("song-artist");
  const pauseButton = document.getElementById("pause");
  const playButton = document.getElementById("play");
  const playlistButton = document.getElementById("playlist");
  const maxDuration = document.getElementById("max-duration");
  const currentTimeRef = document.getElementById("current-time");
  const progressBar = document.getElementById("progress-bar");
  const playlistContainer = document.getElementById("playlist-container");
  const closeButton = document.getElementById("close-button");
  const playlistSongs = document.getElementById("playlist-songs");
  const currentProgress = document.getElementById("current-progress");

  let index = 0;
  let shuffle = false; // shuffle ON/OFF
  let repeat = false;  // repeat current song

  // Detect touch or mouse
  let deviceType = "mouse";
  try {
    document.createEvent("TouchEvent");
    deviceType = "touch";
  } catch (e) {}

  const events = {
    mouse: { click: "click" },
    touch: { click: "touchstart" }
  };

  // Format mm:ss
  const timeFormatter = (timeInput) => {
    let minute = Math.floor(timeInput / 60);
    let second = Math.floor(timeInput % 60);
    return `${minute < 10 ? "0" + minute : minute}:${second < 10 ? "0" + second : second}`;
  };

  // Set song
  const setSong = (arrayIndex) => {
    let { name, link, artist, image } = songsList[arrayIndex];
    index = arrayIndex;
    audio.src = link;
    songName.innerText = name;
    songArtist.innerText = artist;
    songImage.src = image;

    audio.onloadedmetadata = () => {
      maxDuration.innerText = timeFormatter(audio.duration);
    };
  };

  const playAudio = () => {
    audio.play();
    pauseButton.classList.remove("hide");
    playButton.classList.add("hide");
  };

  const pauseAudio = () => {
    audio.pause();
    pauseButton.classList.add("hide");
    playButton.classList.remove("hide");
  };

  const nextSong = () => {
    if (shuffle) {
      // random index
      let randIndex = Math.floor(Math.random() * songsList.length);
      setSong(randIndex);
    } else {
      index = (index + 1) % songsList.length;
      setSong(index);
    }
    playAudio();
  };

  const previousSong = () => {
    if (shuffle) {
      let randIndex = Math.floor(Math.random() * songsList.length);
      setSong(randIndex);
    } else {
      index = (index - 1 + songsList.length) % songsList.length;
      setSong(index);
    }
    playAudio();
  };

  // handle repeat + shuffle properly
  repeatButton.addEventListener("click", () => {
    repeat = !repeat;
    audio.loop = repeat;
    repeatButton.classList.toggle("active", repeat);
    if (repeat) {
      shuffle = false;
      shuffleButton.classList.remove("active");
    }
  });

  shuffleButton.addEventListener("click", () => {
    shuffle = !shuffle;
    shuffleButton.classList.toggle("active", shuffle);
    if (shuffle) {
      repeat = false;
      audio.loop = false;
      repeatButton.classList.remove("active");
    }
  });

  // Controls
  playButton.addEventListener("click", playAudio);
  pauseButton.addEventListener("click", pauseAudio);
  nextButton.addEventListener("click", nextSong);
  prevButton.addEventListener("click", previousSong);

  // Progress bar
  progressBar.addEventListener(events[deviceType].click, (event) => {
    let coordStart = progressBar.getBoundingClientRect().left;
    let coordEnd = deviceType === "mouse" ? event.clientX : event.touches[0].clientX;
    let progress = (coordEnd - coordStart) / progressBar.offsetWidth;
    currentProgress.style.width = progress * 100 + "%";
    audio.currentTime = progress * audio.duration;
    playAudio();
  });

  // Update progress
  setInterval(() => {
    currentTimeRef.innerText = timeFormatter(audio.currentTime);
    currentProgress.style.width = (audio.currentTime / audio.duration) * 100 + "%";
  }, 500);

  // When song ends
  audio.onended = () => {
    if (!repeat) nextSong();
  };

  // Build playlist
  const initializePlaylist = () => {
    playlistSongs.innerHTML = "";
    songsList.forEach((song, i) => {
      let li = document.createElement("li");
      li.classList.add("playlistSong");
      li.innerHTML = `
        <div class="playlist-image-container">
          <img src="${song.image}"/>
        </div>
        <div class="playlist-song-details">
          <span class="playlist-song-name">${song.name}</span>
          <span class="playlist-song-artist-album">${song.artist}</span>
        </div>`;
      li.addEventListener("click", () => {
        setSong(i);
        playAudio();
      });
      playlistSongs.appendChild(li);
    });
  };

  // Playlist toggle
  playlistButton.addEventListener("click", () => {
    playlistContainer.classList.remove("hide");
  });
  closeButton.addEventListener("click", () => {
    playlistContainer.classList.add("hide");
  });

  // Init
  setSong(0);
  initializePlaylist();
}
