document.addEventListener('DOMContentLoaded', function() {
    // Configura a data de início do relacionamento (ano, mês-1, dia)
    const startDate = new Date(2025, 1, 26); // 1 de Janeiro de 2023 (ajuste para sua data)
    
    // Atualiza o contador de dias, meses e anos
    function updateCounter() {
        const today = new Date();
        
        // Calcula a diferença em milissegundos
        const timeDiff = today - startDate;
        
        // Calcula dias totais
        const daysTotal = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        
        // Calcula anos
        const years = Math.floor(daysTotal / 365);
        
        // Calcula meses restantes
        const months = Math.floor((daysTotal % 365) / 30);
        
        // Calcula dias restantes
        const days = Math.floor((daysTotal % 365) % 30);
        
        // Atualiza os elementos
        document.getElementById('years').textContent = years;
        document.getElementById('months').textContent = months;
        document.getElementById('days').textContent = days;
    }
    
    updateCounter();
    setInterval(updateCounter, 86400000); // Atualiza a cada dia
    
    // Cria corações flutuantes
    function createHearts() {
        const heartsContainer = document.getElementById('hearts');
        const heartCount = 20;
        
        for (let i = 0; i < heartCount; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤';
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.top = `${Math.random() * 100}vh`;
            heart.style.fontSize = `${Math.random() * 20 + 10}px`;
            heart.style.animationDuration = `${Math.random() * 4 + 3}s`;
            heart.style.animationDelay = `${Math.random() * 5}s`;
            heartsContainer.appendChild(heart);
        }
    }
    
    createHearts();
    
    // Navegação entre abas
    const navLinks = document.querySelectorAll('.nav-link');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove a classe active de todos os links e conteúdos
            navLinks.forEach(l => l.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Adiciona a classe active ao link clicado
            this.classList.add('active');
            
            // Mostra o conteúdo correspondente
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Atualiza o ano no footer
    document.getElementById('year').textContent = new Date().getFullYear();
    
    // Player de música
    const audioPlayer = document.getElementById('audio-player');
    const playBtn = document.getElementById('play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const playlistBtn = document.getElementById('playlist-btn');
    const closePlaylistBtn = document.getElementById('close-playlist');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const volumeSlider = document.getElementById('volume-slider');
    const albumCover = document.getElementById('album-cover');
    const songTitle = document.getElementById('song-title');
    const songArtist = document.getElementById('song-artist');
    const playlist = document.getElementById('playlist');
    const songList = document.getElementById('song-list');
    
    // Lista de músicas
  // Lista de músicas com capas oficiais
const songs = [
    {
        title: "Velha Infância",
        artist: "Tribalistas",
        cover: "euvc10.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Dois Loucos de Amor",
        artist: "Bruno e Marrone",
        cover: "euvc1.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Outra Vida",
        artist: "Jota Quest",
        cover: "euvc2.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "Minha Vida",
        artist: "Roupa Nova",
        cover: "nos 2.jpeg", // Capa genérica (não encontrada no Spotify)
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp"
    },3
    {
        title: "Você Me Faz",
        artist: "Caetano Veloso",
        cover: "euvc3.jpeg", // Capa genérica
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        title: "Heaven",
        artist: "Bryan Adams",
        cover: "euvc4.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    {
        title: "Young and Beautiful",
        artist: "Lana Del Rey",
        cover: "euvc5.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
        title: "Sure Thing",
        artist: "Miguel",
        cover: "euvc6.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    },
    {
        title: "Teenage Dream",
        artist: "Katy Perry",
        cover: "euvc7.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
    },
    {
        title: "Como Tudo Deve Ser",
        artist: "Charlie Brown Jr.",
        cover: "euvc8.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
    },
    {
        title: "Dona do Meu Pensamento",
        artist: "Zeca Pagodinho",
        cover: "euvc11.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
    },
    {
        title: "Exagerado",
        artist: "Cazuza",
        cover: "euvc12.jpeg",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
    }
];
    
    
    let currentSongIndex = 0;
    
    // Preenche a playlist
    function populatePlaylist() {
        songList.innerHTML = '';
        songs.forEach((song, index) => {
            const li = document.createElement('li');
            li.textContent = `${song.title} - ${song.artist}`;
            li.addEventListener('click', () => {
                loadSong(index);
                togglePlaylist();
            });
            if (index === currentSongIndex) {
                li.classList.add('playing');
            }
            songList.appendChild(li);
        });
    }
    
    // Carrega uma música
    function loadSong(index) {
        currentSongIndex = index;
        const song = songs[index];
        
        songTitle.textContent = song.title;
        songArtist.textContent = song.artist;
        albumCover.src = song.cover;
        audioPlayer.src = song.src;
        
        // Atualiza a classe playing na playlist
        const playlistItems = songList.querySelectorAll('li');
        playlistItems.forEach(item => item.classList.remove('playing'));
        playlistItems[index].classList.add('playing');
        
        // Se a música estava tocando, continua tocando
        if (!audioPlayer.paused) {
            audioPlayer.play();
        }
    }
    
    // Formata o tempo para MM:SS
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
    
    // Atualiza a barra de progresso
    function updateProgress() {
        const { currentTime, duration } = audioPlayer;
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
        currentTimeEl.textContent = formatTime(currentTime);
    }
    
    // Define a duração total quando os metadados são carregados
    audioPlayer.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(audioPlayer.duration);
    });
    
    // Atualiza o progresso enquanto a música toca
    audioPlayer.addEventListener('timeupdate', updateProgress);
    
    // Clique na barra de progresso para avançar/retroceder
    progressBar.parentElement.addEventListener('click', (e) => {
        const width = progressBar.parentElement.clientWidth;
        const clickX = e.offsetX;
        const duration = audioPlayer.duration;
        audioPlayer.currentTime = (clickX / width) * duration;
    });
    
    // Controles do player
    playBtn.addEventListener('click', () => {
        if (audioPlayer.paused) {
            audioPlayer.play();
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            audioPlayer.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
    
    // Próxima música
    nextBtn.addEventListener('click', () => {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
        loadSong(currentSongIndex);
        audioPlayer.play();
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    });
    
    // Música anterior
    prevBtn.addEventListener('click', () => {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        loadSong(currentSongIndex);
        audioPlayer.play();
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    });
    
    // Quando a música termina
    audioPlayer.addEventListener('ended', () => {
        nextBtn.click();
    });
    
    // Controle de volume
    volumeSlider.addEventListener('input', () => {
        audioPlayer.volume = volumeSlider.value;
    });
    
    // Define o volume inicial
    audioPlayer.volume = volumeSlider.value;
    
    // Mostrar/ocultar playlist com overlay
    function togglePlaylist() {
        const playlist = document.getElementById('playlist');
        const overlay = document.getElementById('playlist-overlay');
        
        if (playlist.style.display === 'block') {
            playlist.style.display = 'none';
            overlay.style.display = 'none';
        } else {
            playlist.style.display = 'block';
            overlay.style.display = 'block';
        }
    }
    
    // Eventos para mostrar/ocultar playlist
    playlistBtn.addEventListener('click', togglePlaylist);
    closePlaylistBtn.addEventListener('click', togglePlaylist);
    
    // Fechar playlist ao clicar no overlay
    document.getElementById('playlist-overlay').addEventListener('click', togglePlaylist);
    
    // Inicializa o player
    populatePlaylist();
    loadSong(0);
});