import { ApexLink } from '../js/apex-link.js';
import { renderContent } from '../js/app.js';

export const authHTML = `
    <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; text-align:center;">
        <h1 style="font-size: 40px; letter-spacing: 5px; margin: 0; color: #fff;">VERTEX</h1>
        <h2 style="color: #ff007a; letter-spacing: 4px; font-size: 14px; margin-bottom: 40px;">APEXLINK</h2>
        
        <div style="background: #131522; border: 1px solid #272a3f; padding: 40px; border-radius: 8px; width: 320px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
            
            <h3 id="auth-title" style="color: #fff; margin-top: 0; margin-bottom: 5px; font-size: 18px;">Access Your Identity</h3>
            <p id="auth-subtitle" style="color: #8b90a0; font-size: 12px; margin-bottom: 20px;">Enter your Global Driver ID to connect.</p>
            
            <input type="text" id="auth-id" placeholder="Vertex ID" style="width: 100%; padding: 12px; margin-bottom: 15px; background: #0b0c14; border: 1px solid #272a3f; color: white; box-sizing: border-box; outline: none; border-radius: 4px;">
            <input type="password" id="auth-password" placeholder="Password" style="width: 100%; padding: 12px; margin-bottom: 20px; background: #0b0c14; border: 1px solid #272a3f; color: white; box-sizing: border-box; outline: none; border-radius: 4px;">
            
            <button id="btn-submit" style="width: 100%; padding: 14px; background: linear-gradient(135deg, #ff007a 0%, #7000ff 100%); color: white; border: none; font-weight: bold; cursor: pointer; border-radius: 4px; transition: opacity 0.2s; box-shadow: 0 4px 15px rgba(255,0,122,0.3);">
                INITIALIZE CONNECTION
            </button>

            <div id="auth-loading" style="display: none; color: #00ffcc; font-size: 12px; margin-top: 15px; font-weight: bold; letter-spacing: 1px;">
                CONNECTING TO APEXLINK SERVER...
            </div>

            <div style="margin-top: 25px; border-top: 1px solid #272a3f; padding-top: 15px;">
                <button id="btn-toggle-mode" style="background: none; border: none; color: #8b90a0; font-size: 12px; cursor: pointer; text-decoration: underline;">
                    Don't have an ID? Create Account.
                </button>
            </div>
        </div>
    </div>
`;

export function bindAuthLogic() {
    let isLoginMode = true;
    
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');
    const btnSubmit = document.getElementById('btn-submit');
    const btnToggle = document.getElementById('btn-toggle-mode');
    const loadingText = document.getElementById('auth-loading');

    // Toggle between Login and Register
    btnToggle.addEventListener('click', () => {
        isLoginMode = !isLoginMode;
        if (isLoginMode) {
            title.innerText = "Access Your Identity";
            subtitle.innerText = "Enter your Global Driver ID to connect.";
            btnSubmit.innerText = "INITIALIZE CONNECTION";
            btnToggle.innerText = "Don't have an ID? Create Account.";
        } else {
            title.innerText = "Forge Your Identity";
            subtitle.innerText = "Claim your Vertex ID and join the network.";
            btnSubmit.innerText = "CREATE VERTEX ID";
            btnToggle.innerText = "Already have an ID? Login here.";
        }
    });

    // Handle the async submit
    btnSubmit.addEventListener('click', async () => {
        const id = document.getElementById('auth-id').value;
        const pass = document.getElementById('auth-password').value;

        if (id.length < 3 || pass.length < 5) {
            alert("ID must be 3+ chars, Password 5+ chars.");
            return;
        }

        // Lock UI and show loading
        btnSubmit.style.display = 'none';
        loadingText.style.display = 'block';

        try {
            if (isLoginMode) {
                await ApexLink.login(id, pass);
            } else {
                await ApexLink.register(id, pass);
            }
            // If successful, render the dashboard
            renderContent('dashboard');
        } catch (error) {
            // If failed, reset UI and show error
            alert("SERVER ERROR: " + error);
            btnSubmit.style.display = 'block';
            loadingText.style.display = 'none';
        }
    });
}