// ⏰ Contador regresivo 
const targetDate = new Date("2026-11-27T00:00:00").getTime();

const countdown = () => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance < 0) {
    document.getElementById("countdown").innerHTML = "<p>¡Ya llegó el gran día!</p>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
};

setInterval(countdown, 1000);

// 📍 Scroll suave a secciones
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// ✅ Confirmación de asistencia
function enviarConfirmacion(e) {
  e.preventDefault();
  document.getElementById("mensajeConfirmacion").innerText = "¡Gracias por confirmar! ❤️";
}

// 📲 Compartir por WhatsApp
const mensaje = encodeURIComponent("¡Hola! Te comparto esta hermosa invitación de boda de Mauro & Karen 💍✨\n\n👉 [LINK_DE_LA_INVITACIÓN]\n\n¡No te lo pierdas! 🥂");
const btnWhatsapp = document.getElementById("btn-whatsapp");
if (btnWhatsapp) {
    btnWhatsapp.href = `https://wa.me/?text=${mensaje}`;
}

// 🎵 Control de música de fondo
const btnMusic = document.getElementById("btn-music");
const bgMusic = document.getElementById("bg-music");
let isBgMusicPlaying = false;

if (btnMusic && bgMusic) {
  btnMusic.addEventListener("click", () => {
    if (!isBgMusicPlaying) {
      bgMusic.play();
      btnMusic.textContent = "⏸️ Pausar música";
    } else {
      bgMusic.pause();
      btnMusic.textContent = "🎵 Reproducir música";
    }
    isBgMusicPlaying = !isBgMusicPlaying;
  });
}

// 📋 Copiar al portapapeles con efecto visual
function copyToClipboard(id) {
  const text = document.getElementById(id).innerText;
  const button = event.target;

  navigator.clipboard.writeText(text).then(() => {
    button.classList.add("copiado");

    setTimeout(() => {
      button.classList.remove("copiado");
    }, 1500);
  }).catch(err => {
    console.error("Error al copiar:", err);
  });
}

// 🎁 Toggle de datos bancarios con cambio de texto
function toggleGift() {
  const box = document.getElementById("giftData");
  const btn = document.querySelector(".btn-ver-mas");

  if (box && btn) {
    box.classList.toggle("visible");

    btn.textContent = box.classList.contains("visible")
      ? "Ocultar datos"
      : "Ver datos bancarios";
  }
}

// 💌 Sección de mensajes
const messageForm = document.getElementById("messageForm");
if (messageForm) {
  messageForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (nombre && mensaje) {
      const nuevoMensaje = document.createElement("div");
      nuevoMensaje.classList.add("mensaje-item");
      nuevoMensaje.innerHTML = `<strong>${nombre}:</strong> ${mensaje}`;
      
      const mensajesContainer = document.getElementById("mensajesRecibidos");
      if (mensajesContainer) {
        mensajesContainer.appendChild(nuevoMensaje);
      }

      const confirmacion = document.getElementById("mensajeConfirmacion");
      if (confirmacion) {
        confirmacion.classList.remove("hidden");
      }
      
      this.reset();
    }
  });
}

// ========== PLAYLIST FUNCTIONALITY ==========


// Variables para la playlist simplificada
let playlist = [];
let currentSongIndex = -1;
let isMusicPlaying = false;

// Referencias a elementos del DOM
const songForm = document.getElementById('songForm');
const songsList = document.getElementById('songsList');
const songCount = document.getElementById('songCount');
const currentSongTitle = document.getElementById('currentSongTitle');
const currentSongArtist = document.getElementById('currentSongArtist');

// Canciones de ejemplo
const sampleSongs = [
    {
        title: "Coincidir",
        artist: "Macaco",
        message: "Una canción para probar"
    },
    {
        title: "Uptown Funk",
        artist: "Mark Ronson ft. Bruno Mars",
        message: "Para que la pista de baile no pare nunca"
    },
    {
        title: "I Will Survive",
        artist: "Gloria Gaynor",
        message: "Un clásico que nunca falla en las fiestas"
    }
];

// Inicializar playlist solo si existen los elementos
function initializePlaylist() {
    if (songsList && songCount) {
        playlist = [...sampleSongs];
        updateCounter();
        renderPlaylist();
    }
}

// Función para actualizar el contador
function updateCounter() {
    if (songCount) {
        songCount.textContent = playlist.length;
    }
}

// Función para renderizar la lista de canciones
function renderPlaylist() {
    if (!songsList) return;

    if (playlist.length === 0) {
        songsList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🎶</div>
                <p class="detail-text">¡Sé el primero en agregar una canción!</p>
                <p class="detail-text" style="margin-top: 8px; opacity: 0.7;">Cada canción hará nuestra fiesta más especial</p>
            </div>
        `;
        return;
    }

    const songsHTML = playlist.map((song, index) => 
        `<div class="song-item ${index === currentSongIndex ? 'playing' : ''}" data-index="${index}">
            <div class="song-title subtitle">${song.title}</div>
            <div class="song-artist detail-text">por ${song.artist}</div>
            ${song.message ? `<div class="song-message detail-text">"${song.message}"</div>` : ''}
            ${index === currentSongIndex && isMusicPlaying ? '<div class="play-indicator">🎵</div>' : ''}
        </div>`
    ).join('');

    songsList.innerHTML = songsHTML;

    // Hacer las canciones clickeables
    document.querySelectorAll('.song-item').forEach(item => {
        item.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            selectSong(index);
        });
    });
}

// Función para seleccionar una canción y reproducir música de fondo
// Variables adicionales para el audio real
let realAudio = null;
let isRealAudioPlaying = false;


// Inicializar el audio real cuando el DOM esté listo
function initializeRealAudio() {
    realAudio = document.getElementById('coincidir-audio');
    if (realAudio) {
        realAudio.addEventListener('ended', () => {
            isRealAudioPlaying = false;
            renderPlaylist(); // Re-renderizar para quitar indicador de reproducción
        });
    }
}

// Función ACTUALIZADA para seleccionar una canción
function selectSong(index) {
    if (index < 0 || index >= playlist.length) return;

    currentSongIndex = index;
    const song = playlist[index];

    // Actualizar información mostrada
    if (currentSongTitle) {
        currentSongTitle.textContent = song.title;
    }
    if (currentSongArtist) {
        currentSongArtist.textContent = `por ${song.artist}`;
    }

    // NUEVA LÓGICA: Si es la primera canción (Coincidir), reproducir audio real
    if (index === 0 && realAudio) {
        // Pausar música de fondo si está sonando
        if (bgMusic && isBgMusicPlaying) {
            bgMusic.pause();
            isBgMusicPlaying = false;
            if (btnMusic) {
                btnMusic.textContent = "🎵 Reproducir música";
            }
        }

        // Toggle del audio real
        if (isRealAudioPlaying) {
            realAudio.pause();
            realAudio.currentTime = 0;
            isRealAudioPlaying = false;
            isMusicPlaying = false;
        } else {
            realAudio.currentTime = 0;
            realAudio.play().then(() => {
                isRealAudioPlaying = true;
                isMusicPlaying = true;
            }).catch(e => {
                console.log('No se pudo reproducir el audio real:', e);
                isRealAudioPlaying = false;
                isMusicPlaying = false;
            });
        }
    } else {
        // Para las demás canciones, usar música de fondo como antes
        if (realAudio && isRealAudioPlaying) {
            realAudio.pause();
            realAudio.currentTime = 0;
            isRealAudioPlaying = false;
        }

        if (bgMusic) {
            bgMusic.currentTime = 0;
            bgMusic.play().then(() => {
                isMusicPlaying = true;
                if (btnMusic) {
                    btnMusic.textContent = "⏸️ Pausar música";
                }
                isBgMusicPlaying = true;
            }).catch(e => {
                console.log('No se pudo reproducir la música de fondo');
                isMusicPlaying = false;
            });
        }
    }

    // Re-renderizar para mostrar el estado activo
    renderPlaylist();
}

// Función para hacer clickeable el reproductor
function initializeReproductorClick() {
    const reproductorImg = document.querySelector('.music-img'); // La imagen del reproductor
    
    if (reproductorImg && realAudio) {
        // Hacer la imagen clickeable
        reproductorImg.style.cursor = 'pointer';
        
        reproductorImg.addEventListener('click', function() {
            // Pausar música de fondo si está sonando
            if (bgMusic && isBgMusicPlaying) {
                bgMusic.pause();
                isBgMusicPlaying = false;
                if (btnMusic) {
                    btnMusic.textContent = "🎵 Reproducir música";
                }
            }

            // Toggle del audio de Coincidir
            if (isRealAudioPlaying) {
                realAudio.pause();
                realAudio.currentTime = 0;
                isRealAudioPlaying = false;
                // Actualizar display
                if (currentSongTitle) {
                    currentSongTitle.textContent = "Selecciona una canción";
                }
                if (currentSongArtist) {
                    currentSongArtist.textContent = "de la lista para reproducir";
                }
                currentSongIndex = -1;
            } else {
                realAudio.currentTime = 0;
                realAudio.play().then(() => {
                    isRealAudioPlaying = true;
                    // Actualizar display con Coincidir
                    if (currentSongTitle) {
                        currentSongTitle.textContent = "Coincidir";
                    }
                    if (currentSongArtist) {
                        currentSongArtist.textContent = "por Macaco";
                    }
                    currentSongIndex = 0;
                }).catch(e => {
                    console.log('No se pudo reproducir el audio:', e);
                    isRealAudioPlaying = false;
                });
            }
            
            renderPlaylist(); // Re-renderizar para mostrar estado
        });
    }
}

// Función para inicializar la aplicación
function initializeApp() {
    initializePlaylist();
    initializeRealAudio();
    initializeReproductorClick();
}

// Manejador de eventos para cuando el DOM esté listo
function handleDOMContentLoaded() {
    initializeApp();
    
    // Manejar el envío del formulario de canciones
    if (songForm) {
        songForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const titleInput = document.getElementById('songTitle');
            const artistInput = document.getElementById('songArtist');
            const messageInput = document.getElementById('songMessage');

            if (!titleInput || !artistInput) return;

            const title = titleInput.value.trim();
            const artist = artistInput.value.trim();
            const message = messageInput ? messageInput.value.trim() : '';

            if (title && artist) {
                // Agregar la canción a la playlist
                playlist.push({
                    title: title,
                    artist: artist,
                    message: message || null,
                    timestamp: new Date()
                });

                // Limpiar el formulario
                this.reset();

                // Actualizar la vista
                renderPlaylist();
                updateCounter();

                // Scroll suave hacia las canciones
                if (songsList) {
                    songsList.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            }
        });
    }
}

// Inicialización cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleDOMContentLoaded);
} else {
    // DOM ya está listo
    handleDOMContentLoaded();
}