// fase3.js - Final Brute-Force Check

// --- GATEKEEPER LOCK ---
window.onload = function() {
    checkAccess('fase2_cleared'); 
}

async function verifyFinalFlag() {
    const input = document.getElementById('final-flag-input').value.trim().toUpperCase();
    const sysMessage = document.getElementById('sys-message');
    const mainContent = document.getElementById('main-content');
    const victoryScreen = document.getElementById('victory-screen');
    
    const FINAL_FLAG_HASH = "732fdfa05a293070250ead01ad57dd92a4868b321c8b81f129a2bc55fd742aa6"; 
    
    const inputHash = await hashInput(input);
    
    if (inputHash === FINAL_FLAG_HASH) {
        mainContent.style.display = 'none';
        victoryScreen.style.display = 'block';
        
        localStorage.removeItem('fase1_cleared');
        localStorage.removeItem('fase2_cleared');
        
    } else {
        sysMessage.style.color = "var(--alert-red)";
        sysMessage.textContent = "KOORDINAT TIDAK DIKENAL. RUDAL LEVANT SEMAKIN MENDEKAT!";
    }
}