// fase2.js - Webmail Logic & Verification

// --- GATEKEEPER LOCK ---
window.onload = function() {
    checkAccess('fase1_cleared'); // Memanggil fungsi keamanan dari main.js
}

// --- WEBMAIL LOGIN LOGIC ---
async function attemptLogin() {
    const emailInput = document.getElementById('email-input').value.trim();
    const passInput = document.getElementById('pass-input').value.trim();
    const loginMsg = document.getElementById('login-msg');

    const EMAIL_HASH = "a199dac8da14d81bd41c6a89897ce3837e3cd8b7f3415aaf2ae0327885a6c150"; 
    const PASS_HASH = "2d69fab67578f06e2dda78656859f48be8a0c4529c3668db53777eb9d83aa2c3";

    const inputEmailHash = await hashInput(emailInput);
    const inputPassHash = await hashInput(passInput);

    if (inputEmailHash === EMAIL_HASH && inputPassHash === PASS_HASH) {
        document.getElementById('briefing-section').style.display = 'none';
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('webmail-dashboard').style.display = 'block';
    } else {
        loginMsg.textContent = "AUTHENTICATION FAILED: Kredensial tidak valid.";
    }
}

async function verifyFase2Flag() {
    const input = document.getElementById('fase2-flag-input').value.trim().toUpperCase();
    const sysMessage = document.getElementById('fase2-sys-message');
    
    const CORRECT_VM_FLAG_HASH = "9bfad3b1c5dec3dcaf0bef3a8394696991139fb2c26d1bd0750e01151c24015c"; 
    
    const inputHash = await hashInput(input);
    
    if (inputHash === CORRECT_VM_FLAG_HASH) {
        sysMessage.style.color = "var(--terminal-green)";
        sysMessage.innerHTML = "TARGET DIKONFIRMASI. MENGAKSES FASE 3...<br>Mengalihkan halaman dalam 3 detik.";
        
        localStorage.setItem('fase2_cleared', 'true');
        
        setTimeout(() => {
            window.location.href = "fase3.html"; // Redirect ke Fase 3
        }, 3000);
    } else {
        sysMessage.style.color = "var(--alert-red)";
        sysMessage.textContent = "AKSES DITOLAK: FLAG TARGET TIDAK VALID.";
    }
}