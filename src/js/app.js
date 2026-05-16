import { ApexLink } from './apex-link.js';
import { authHTML, bindAuthLogic } from '../views/auth.js';
import { dashboardHTML, bindDashboardLogic } from '../views/dashboard.js';
import { storeHTML, bindStoreLogic, resetStoreView } from '../views/store.js';
import { libraryHTML } from '../views/library.js';
import { bugsHTML, bindBugsLogic } from '../views/bugs.js'; // Swapped view engine module import

const mainViewport = document.getElementById('main-viewport');
const sidebar = document.getElementById('sidebar-nav');

export function renderContent(viewKey) {
    if (!ApexLink.currentUser && viewKey !== 'auth') {
        renderContent('auth');
        return;
    }

    if (ApexLink.currentUser) {
        sidebar.style.display = 'flex';
        document.getElementById('display-username').innerText = ApexLink.userProfile.displayName.toUpperCase();
    }

    switch(viewKey) {
        case 'auth':
            sidebar.style.display = 'none';
            mainViewport.innerHTML = authHTML;
            bindAuthLogic();
            break;
        case 'dashboard':
            mainViewport.innerHTML = dashboardHTML(ApexLink); 
            bindDashboardLogic();
            break;
        case 'store':
            mainViewport.innerHTML = storeHTML(ApexLink); 
            bindStoreLogic(); 
            break;
        case 'library':
            mainViewport.innerHTML = libraryHTML(ApexLink);
            break;
        case 'bugs':
            mainViewport.innerHTML = bugsHTML; // Route target map to feedback engine
            bindBugsLogic();
            break;
    }
}

document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
        document.querySelectorAll('.menu-tab').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        if (e.target.getAttribute('data-target') === 'store') {
            resetStoreView();
        }
        
        renderContent(e.target.getAttribute('data-target'));
    });
});

// Boot launcher platform lifecycle execution routing structures
renderContent('auth');

// ==========================================
// USER SETTINGS & LOGOUT LOGIC
// ==========================================
const identityCard = document.getElementById('identity-card');
const settingsModal = document.getElementById('settings-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnSaveSettings = document.getElementById('btn-save-settings');
const btnLogout = document.getElementById('btn-logout');

identityCard.addEventListener('click', () => {
    try {
        if (!ApexLink.currentUser) return;
        const profile = ApexLink.userProfile || { displayName: ApexLink.currentUser, email: '', region: 'EU' };
        document.getElementById('setting-display-name').value = profile.displayName || '';
        document.getElementById('setting-email').value = profile.email || '';
        document.getElementById('setting-region').value = profile.region || 'EU';
        settingsModal.style.display = 'flex';
    } catch (error) {
        alert("MODAL LAUNCH ERROR: " + error.message);
    }
});

btnCloseModal.addEventListener('click', () => { settingsModal.style.display = 'none'; });

btnSaveSettings.addEventListener('click', async () => {
    const newName = document.getElementById('setting-display-name').value;
    const newEmail = document.getElementById('setting-email').value;
    const newRegion = document.getElementById('setting-region').value;
    const originalText = btnSaveSettings.innerText;
    btnSaveSettings.innerText = "VERIFYING...";
    try {
        await ApexLink.updateProfile(newName, newEmail, newRegion);
        document.getElementById('display-username').innerText = ApexLink.userProfile.displayName.toUpperCase();
        btnSaveSettings.style.backgroundColor = "#00ffcc";
        btnSaveSettings.style.color = "#0b0c14";
        btnSaveSettings.innerText = "PROFILE UPDATED";
        setTimeout(() => {
            btnSaveSettings.style.backgroundColor = "#7000ff";
            btnSaveSettings.style.color = "#fff";
            btnSaveSettings.innerText = originalText;
            settingsModal.style.display = 'none';
        }, 1000);
    } catch (error) {
        alert("UPDATE FAILED: " + error);
        btnSaveSettings.innerText = originalText;
    }
});

btnLogout.addEventListener('click', () => {
    ApexLink.logout();
    settingsModal.style.display = 'none';
    sidebar.style.display = 'none';
    renderContent('auth');
});