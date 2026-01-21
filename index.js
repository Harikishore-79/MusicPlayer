const songs = [
      { title: "OG-The Gangster", artist:"SS Thaman", src: "Washi-o-Washi" },
      { title: "Salaar-The Ceasefire", artist: "Ravi Basrur", src: "Wrap of Salaar" },
      { title: "Devara-Part-1", artist: "Anirudh", src: "Devara Thandavam" }
    ];

    let songIndex = 0;
    const audio = document.getElementById("audio");
    const title = document.getElementById("title");
    const artist = document.getElementById("artist");
    const playBtn = document.getElementById("play");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");
    const progress = document.getElementById("progress");
    const volume = document.getElementById("volume");
    const durationEl = document.getElementById("duration");

    function loadSong(song) {
      title.textContent = song.title;
      artist.textContent = song.artist;
      audio.src = song.src;
    }

    function playSong() {
      audio.play();
      playBtn.textContent = "⏸";
    }

    function pauseSong() {
      audio.pause();
      playBtn.textContent = "▶";
    }

    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        playSong();
      } else {
        pauseSong();
      }
    });

    prevBtn.addEventListener("click", () => {
      songIndex = (songIndex - 1 + songs.length) % songs.length;
      loadSong(songs[songIndex]);
      playSong();
    });

    nextBtn.addEventListener("click", () => {
      songIndex = (songIndex + 1) % songs.length;
      loadSong(songs[songIndex]);
      playSong();
    });

    audio.addEventListener("timeupdate", () => {
      progress.value = (audio.currentTime / audio.duration) * 100;
      updateDuration();
    });

    progress.addEventListener("input", () => {
      audio.currentTime = (progress.value / 100) * audio.duration;
    });

    volume.addEventListener("input", () => {
      audio.volume = volume.value;
    });

    audio.addEventListener("ended", () => {
      nextBtn.click(); // autoplay next song
    });

    function updateDuration() {
      let current = formatTime(audio.currentTime);
      let total = formatTime(audio.duration);
      durationEl.textContent =`${current}/ $ {total}`;
    }

    function formatTime(seconds) {
      if (isNaN(seconds)) return "00:00";
      let m = Math.floor(seconds / 60);
      let s = Math.floor(seconds % 60);
      return`${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    // Load the first song
    loadSong(songs[songIndex]);