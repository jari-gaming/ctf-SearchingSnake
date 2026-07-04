// --- LOGIKA SLIDING PUZZLE & TIMER ---
const board = document.getElementById('puzzle-board');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
let tiles = [];
let timerInterval;
let timeLeft = 60;
let isSolved = false;
let hasStarted = false;

// Fungsi saat halaman pertama kali dimuat (menampilkan papan terurut namun terkunci)
function initBoard() {
    tiles = [1, 2, 3, 4, 5, 6, 7, 8, ""];
    renderBoard();
}

// Fungsi yang dipanggil saat tombol MULAI ditekan
function startGame() {
    hasStarted = true;
    startBtn.style.display = 'none'; // Sembunyikan tombol mulai
    board.classList.remove('locked'); // Buka kunci papan
    isSolved = false;
    initPuzzle(); // Acak dan mulai waktu
}

// Inisialisasi Puzzle yang pasti bisa diselesaikan
function initPuzzle() {
    tiles = [1, 2, 3, 4, 5, 6, 7, 8, ""];
    shufflePuzzle(50); // Lakukan 50 langkah acak yang valid
    renderBoard();
    startTimer();
}

function shufflePuzzle(moves) {
    for (let i = 0; i < moves; i++) {
        let emptyIdx = tiles.indexOf("");
        let validMoves = getValidMoves(emptyIdx);
        let randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
        // Swap
        [tiles[emptyIdx], tiles[randomMove]] = [tiles[randomMove], tiles[emptyIdx]];
    }
}

function getValidMoves(emptyIdx) {
    let moves = [];
    if (emptyIdx % 3 !== 0) moves.push(emptyIdx - 1); // Kiri
    if (emptyIdx % 3 !== 2) moves.push(emptyIdx + 1); // Kanan
    if (emptyIdx >= 3) moves.push(emptyIdx - 3);      // Atas
    if (emptyIdx <= 5) moves.push(emptyIdx + 3);      // Bawah
    return moves;
}

function renderBoard() {
    board.innerHTML = '';
    tiles.forEach((number, index) => {
        const tile = document.createElement('div');
        tile.className = 'tile' + (number === "" ? ' empty' : '');
        tile.textContent = number;
        // Hanya izinkan klik jika permainan sudah dimulai
        tile.onclick = () => {
            if (hasStarted) moveTile(index);
        };
        board.appendChild(tile);
    });
}

function moveTile(index) {
    if (isSolved) return;
    let emptyIdx = tiles.indexOf("");
    let validMoves = getValidMoves(emptyIdx);
    
    if (validMoves.includes(index)) {
        // Swap tile yang diklik dengan tile kosong
        [tiles[emptyIdx], tiles[index]] = [tiles[index], tiles[emptyIdx]];
        renderBoard();
        checkWin();
    }
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 60;
    timerDisplay.style.color = "var(--alert-red)";
    timerDisplay.textContent = formatTime(timeLeft);
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = formatTime(timeLeft);
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("WAKTU HABIS! Enkripsi mengacak ulang blok memori...");
            // Reset dan acak ulang jika gagal
            initPuzzle(); 
        }
    }, 1000);
}

function formatTime(seconds) {
    let m = Math.floor(seconds / 60).toString().padStart(2, '0');
    let s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

function checkWin() {
    const winState = [1, 2, 3, 4, 5, 6, 7, 8, ""];
    if (JSON.stringify(tiles) === JSON.stringify(winState)) {
        isSolved = true;
        hasStarted = false; // Hentikan interaksi lebih lanjut
        clearInterval(timerInterval);
        timerDisplay.style.color = "var(--terminal-green)";
        timerDisplay.textContent = "SIGNAL STABIL";
        board.classList.add('locked'); // Kunci papan setelah menang
        
        alert("REKONSTRUKSI MEMORI BERHASIL!\nMengunduh berkas intelijen terenkripsi secara otomatis...");
        triggerDownload();
    }
}

function triggerDownload() {
    
    const secretPath = ["cGNh", "ZDIz", "OTgu", "cG5n"];
    
    const decodedPath = atob(secretPath.join('')); 

    const link = document.createElement('a');
    link.href = decodedPath; 
    link.download = 'EB01-INTERCEPTED-DATA.png'; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

async function verifyFlag() {
    const input = document.getElementById('flag-input').value.trim();
    const sysMessage = document.getElementById('sys-message');
    
    const CORRECT_HASH = "9596f0f79262ef295d95648d708f47aab58ef97e8a99063ae612e50a6cb714e1"; 
    
    const inputHash = await hashInput(input);
    
    if (inputHash === CORRECT_HASH) {
        sysMessage.style.color = "var(--terminal-green)";
        sysMessage.innerHTML = "KODE DITERIMA. AKSES FASE 2 DIBUKA...<br>Mengalihkan halaman dalam 3 detik.";
        
        // Simpan status keberhasilan di browser
        localStorage.setItem('fase1_cleared', 'true');
        
        setTimeout(() => {
            window.location.href = "fase2.html"; // Redirect ke Fase 2
        }, 3000);
    } else {
        sysMessage.style.color = "var(--alert-red)";
        sysMessage.textContent = "AKSES DITOLAK: KODE DEKRIPSI TIDAK VALID.";
    }
}

// Tampilkan papan terkunci saat halaman dimuat
window.onload = initBoard;