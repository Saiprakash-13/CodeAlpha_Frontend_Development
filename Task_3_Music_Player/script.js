
// ===================================
// VYBE MUSIC PLAYER - JAVASCRIPT
// ===================================

// Song collection
const songs = [
    {
        title: "A Sky Full of Stars",
        artist: "Coldplay",
        album: "Ghost Stories",
        duration: "4:28",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=300",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Dreams",
        artist: "Ambient Waves",
        album: "Dreamscape",
        duration: "5:12",
        cover: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=300",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Midnight City",
        artist: "M83",
        album: "Hurry Up, We're Dreaming",
        duration: "4:03",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=300",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "Ocean Eyes",
        artist: "Billie Eilish",
        album: "Don't Smile at Me",
        duration: "3:20",
        cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=300",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        title: "Golden Hour",
        artist: "JVKE",
        album: "this is what ____ feels like",
        duration: "3:29",
        cover: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=300",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    }
];

// Audio element
const audio = new Audio();
audio.volume = 0.7;

// Current player state
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// HTML elements
const songList = document.getElementById("songList");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");

const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playerCover = document.getElementById("playerCover");

const progressBar = document.getElementById("progressBar");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");
const volumeBar = document.getElementById("volumeBar");

// Format seconds into minutes:seconds
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Display playlist
function renderSongs() {
    songList.innerHTML = "";

    songs.forEach((song, index) => {
        const songItem = document.createElement("div");

        songItem.className = "song-item";
        songItem.dataset.index = index;

        songItem.innerHTML = `
            <span class="song-number">${String(index + 1).padStart(2, "0")}</span>

            <div class="song-details">
                <img src="${song.cover}" alt="${song.title} album cover">
                <div>
                    <h4>${song.title}</h4>
                    <p>${song.artist}</p>
                </div>
            </div>

            <span class="song-album">${song.album}</span>
            <span class="song-duration">${song.duration}</span>
        `;

        songItem.addEventListener("click", () => {
            loadSong(index);
            playSong();
        });

        songList.appendChild(songItem);
    });
}

// Load selected song
function loadSong(index) {
    currentSongIndex = index;

    const song = songs[currentSongIndex];

    audio.src = song.src;

    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;
    playerCover.src = song.cover;

    progressBar.value = 0;
    currentTimeDisplay.textContent = "0:00";
    durationDisplay.textContent = song.duration;

    updateActiveSong();
}

// Highlight currently selected song
function updateActiveSong() {
    const songItems = document.querySelectorAll(".song-item");

    songItems.forEach((item, index) => {
        item.classList.toggle("active", index === currentSongIndex);
    });
}

// Play music
function playSong() {
    if (!audio.src) {
        loadSong(currentSongIndex);
    }

    audio.play()
        .then(() => {
            isPlaying = true;
            playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            playBtn.setAttribute("aria-label", "Pause");
        })
        .catch(error => {
            console.error("Unable to play audio:", error);
        });
}

// Pause music
function pauseSong() {
    audio.pause();
    isPlaying = false;

    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    playBtn.setAttribute("aria-label", "Play");
}

// Play or pause button
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Next song
function nextSong() {
    if (isShuffle && songs.length > 1) {
        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (randomIndex === currentSongIndex);

        loadSong(randomIndex);
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
        loadSong(currentSongIndex);
    }

    playSong();
}

// Previous song
function previousSong() {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    currentSongIndex =
        (currentSongIndex - 1 + songs.length) % songs.length;

    loadSong(currentSongIndex);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", previousSong);

// Shuffle
shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);

    shuffleBtn.title = isShuffle
        ? "Shuffle is ON"
        : "Shuffle is OFF";
});

// Repeat
repeatBtn.addEventListener("click", () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle("active", isRepeat);

    repeatBtn.title = isRepeat
        ? "Repeat is ON"
        : "Repeat is OFF";
});

// Update progress bar
audio.addEventListener("timeupdate", () => {
    if (audio.duration && Number.isFinite(audio.duration)) {
        const progress =
            (audio.currentTime / audio.duration) * 100;

        progressBar.value = progress;

        currentTimeDisplay.textContent =
            formatTime(audio.currentTime);
    }
});

// Seek through the song
progressBar.addEventListener("input", () => {
    if (audio.duration && Number.isFinite(audio.duration)) {
        audio.currentTime =
            (progressBar.value / 100) * audio.duration;
    }
});

// Update actual duration when audio loads
audio.addEventListener("loadedmetadata", () => {
    durationDisplay.textContent = formatTime(audio.duration);
});

// Volume control
volumeBar.addEventListener("input", () => {
    audio.volume = Number(volumeBar.value);
});

// Automatically play next song when current song ends
audio.addEventListener("ended", () => {
    if (isRepeat) {
        audio.currentTime = 0;
        playSong();
    } else {
        nextSong();
    }
});

// Favorite icon toggle
const favoriteIcon = document.querySelector(".favorite-icon");

favoriteIcon.addEventListener("click", () => {
    favoriteIcon.classList.toggle("fa-regular");
    favoriteIcon.classList.toggle("fa-solid");
    favoriteIcon.classList.toggle("active");
});

// Initialize player
renderSongs();
loadSong(0);
