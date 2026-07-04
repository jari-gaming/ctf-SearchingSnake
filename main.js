// main.js - Global Security & Utility Functions

async function hashInput(text) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Gatekeeper: Mengecek apakah fase sebelumnya sudah diselesaikan
function checkAccess(requiredFaseKey) {
    if (localStorage.getItem(requiredFaseKey) !== 'true') {
        alert("AKSES DITOLAK: Anda belum menyelesaikan Protokol Investigasi sebelumnya.");
        window.location.href = "index.html"; 
    }
}