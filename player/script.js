const songs = [
    {
        title: "Midnight Dreams",
        artist: "Luna Echo",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
        duration: "4:47"
    },
    {
        title: "Neon Lights",
        artist: "Synthwave Collective",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
        duration: "5:12"
    },
    {
        title: "Ocean Breeze",
        artist: "Coastal Vibes",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
        duration: "3:58"
    },
    {
        title: "Electric Soul",
        artist: "The Groove Makers",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        cover: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop",
        duration: "4:23"
    },
    {
        title: "Sunset Boulevard",
        artist: "City Lights Band",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        cover: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop",
        duration: "5:01"
    },
    {
        title: "Aurora Borealis",
        artist: "Northern Sounds",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
        duration: "4:35"
    }
];


const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const timeline = document.getElementById('timeline');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const volumeSlider = document.getElementById('volumeSlider');
const volumeBtn = document.getElementById('volumeBtn');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const albumImage = document.getElementById('albumImage');
const albumArt = document.getElementById('albumArt');
const playlistToggle = document.getElementById('playlistToggle');
const playlistSection = document.getElementById('playlistSection');
const playlist = document.getElementById('playlist');
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.pause-icon');
const volumeHigh = document.querySelector('.volume-high');
const volumeMute = document.querySelector('.volume-mute');


let currentSongIndex = 0;
let isPlaying = false;
let isMuted = false;
let previousVolume = 70;


function init() {
    loadSong(currentSongIndex);
    createPlaylist();
    setupEventListeners();
    audioPlayer.volume = volumeSlider.value / 100;
}


function loadSong(index) {
    const song = songs[index];
    audioPlayer.src = song.src;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    albumImage.src = song.cover;
    currentSongIndex = index;
    updatePlaylistActive();
}


function togglePlay() {
    if (isPlaying) {
        audioPlayer.pause();
    } else {
        audioPlayer.play();
    }
}


function playSong() {
    isPlaying = true;
    albumArt.classList.add('playing');
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');
}


function pauseSong() {
    isPlaying = false;
    albumArt.classList.remove('playing');
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
}


function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(currentSongIndex);
    if (isPlaying) {
        audioPlayer.play();
    }
}


function nextSong() {
    currentSongIndex++;
    if (currentSongIndex >= songs.length) {
        currentSongIndex = 0;
    }
    loadSong(currentSongIndex);
    if (isPlaying) {
        audioPlayer.play();
    }
}


function updateProgress() {
    const { duration, currentTime } = audioPlayer;
    
    if (!isNaN(duration)) {
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
        timeline.value = progressPercent;
    }
    

    currentTimeEl.textContent = formatTime(currentTime);
    if (!isNaN(duration)) {
        totalTimeEl.textContent = formatTime(duration);
    }
}


function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (clickX / width) * duration;
}


function timelineChange() {
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (timeline.value / 100) * duration;
}


function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function changeVolume() {
    audioPlayer.volume = volumeSlider.value / 100;
    previousVolume = volumeSlider.value;
    
    if (volumeSlider.value == 0) {
        volumeHigh.classList.add('hidden');
        volumeMute.classList.remove('hidden');
        isMuted = true;
    } else {
        volumeHigh.classList.remove('hidden');
        volumeMute.classList.add('hidden');
        isMuted = false;
    }
}


function toggleMute() {
    if (isMuted) {
        audioPlayer.volume = previousVolume / 100;
        volumeSlider.value = previousVolume;
        volumeHigh.classList.remove('hidden');
        volumeMute.classList.add('hidden');
        isMuted = false;
    } else {
        previousVolume = volumeSlider.value;
        audioPlayer.volume = 0;
        volumeSlider.value = 0;
        volumeHigh.classList.add('hidden');
        volumeMute.classList.remove('hidden');
        isMuted = true;
    }
}


function togglePlaylist() {
    playlistSection.classList.toggle('show');
}


function createPlaylist() {
    playlist.innerHTML = '';
    songs.forEach((song, index) => {
        const playlistItem = document.createElement('div');
        playlistItem.classList.add('playlist-item');
        if (index === currentSongIndex) {
            playlistItem.classList.add('active');
        }
        
        playlistItem.innerHTML = `
            <img src="${song.cover}" alt="${song.title}" class="playlist-item-img">
            <div class="playlist-item-info">
                <div class="playlist-item-title">${song.title}</div>
                <div class="playlist-item-artist">${song.artist}</div>
            </div>
            <div class="playlist-item-duration">${song.duration}</div>
        `;
        
        playlistItem.addEventListener('click', () => {
            loadSong(index);
            audioPlayer.play();
        });
        
        playlist.appendChild(playlistItem);
    });
}

function updatePlaylistActive() {
    const playlistItems = document.querySelectorAll('.playlist-item');
    playlistItems.forEach((item, index) => {
        if (index === currentSongIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}


function setupEventListeners() {
   
    playBtn.addEventListener('click', togglePlay);
    audioPlayer.addEventListener('play', playSong);
    audioPlayer.addEventListener('pause', pauseSong);
    
   
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    
    
    audioPlayer.addEventListener('timeupdate', updateProgress);
    
  
    timeline.addEventListener('input', timelineChange);
    
 
    volumeSlider.addEventListener('input', changeVolume);
    volumeBtn.addEventListener('click', toggleMute);
    
    
    playlistToggle.addEventListener('click', togglePlaylist);
    
   
    audioPlayer.addEventListener('ended', nextSong);
    

    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case ' ':
                e.preventDefault();
                togglePlay();
                break;
            case 'ArrowLeft':
                audioPlayer.currentTime -= 5;
                break;
            case 'ArrowRight':
                audioPlayer.currentTime += 5;
                break;
            case 'ArrowUp':
                e.preventDefault();
                volumeSlider.value = Math.min(100, parseInt(volumeSlider.value) + 10);
                changeVolume();
                break;
            case 'ArrowDown':
                e.preventDefault();
                volumeSlider.value = Math.max(0, parseInt(volumeSlider.value) - 10);
                changeVolume();
                break;
        }
    });
}


init();