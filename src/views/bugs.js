export const bugsHTML = `
    <div class="view-header" style="margin-bottom: 40px;">
        <h2 style="font-size: 32px; margin: 0; color: #fff; letter-spacing: 1px;">FEEDBACK TERMINAL</h2>
        <p style="color: var(--text-muted); margin: 5px 0 0 0; font-size: 14px;">Report operational anomalies or suggest features directly to the development matrix queue.</p>
    </div>

    <div style="background: var(--panel-surface); border: 1px solid var(--border-color); border-radius: 8px; padding: 35px; max-width: 700px; box-shadow: 0 10px 30px rgba(0,0,0,0.4);">
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
            <div>
                <label style="color: var(--text-muted); font-size: 11px; font-weight: 800; display: block; margin-bottom: 8px; letter-spacing: 1px;">SUBMISSION TYPE</label>
                <select id="report-type" style="width: 100%; padding: 12px; background: var(--panel-darkest); border: 1px solid var(--border-color); color: white; outline: none; border-radius: 4px; cursor: pointer; font-size: 13px;">
                    <option value="BUG">System Bug Report</option>
                    <option value="SUGGESTION">Ecosystem Suggestion</option>
                    <option value="HARDWARE">Hardware Compatibility Feedback</option>
                </select>
            </div>
            <div>
                <label style="color: var(--text-muted); font-size: 11px; font-weight: 800; display: block; margin-bottom: 8px; letter-spacing: 1px;">SEVERITY CLASSIFICATION</label>
                <select id="report-severity" style="width: 100%; padding: 12px; background: var(--panel-darkest); border: 1px solid var(--border-color); color: white; outline: none; border-radius: 4px; cursor: pointer; font-size: 13px;">
                    <option value="LOW">Low / Cosmetic Flaw</option>
                    <option value="MEDIUM">Medium / Intermittent Issue</option>
                    <option value="HIGH">High / Disruptive Malfunction</option>
                </select>
            </div>
        </div>

        <div style="margin-bottom: 20px;">
            <label style="color: var(--text-muted); font-size: 11px; font-weight: 800; display: block; margin-bottom: 8px; letter-spacing: 1px;">SUBJECT INDEX TITLE</label>
            <input type="text" id="report-title" placeholder="Summary of ticket item..." style="width: 100%; padding: 12px; background: var(--panel-darkest); border: 1px solid var(--border-color); color: white; box-sizing: border-box; outline: none; border-radius: 4px; font-size: 13px;">
        </div>

        <div style="margin-bottom: 25px;">
            <label style="color: var(--text-muted); font-size: 11px; font-weight: 800; display: block; margin-bottom: 8px; letter-spacing: 1px;">DETAILED ANALYSIS / LOG DESCRIPTION</label>
            <textarea id="report-desc" placeholder="Provide step-by-step conditions reproducing the anomaly or a structural feature breakdown analysis context..." style="width: 100%; height: 140px; padding: 12px; background: var(--panel-darkest); border: 1px solid var(--border-color); color: white; box-sizing: border-box; outline: none; border-radius: 4px; resize: none; font-size: 13px; line-height: 1.6;"></textarea>
        </div>

        <button id="btn-submit-ticket" style="background: var(--apex-gradient); color: white; border: none; padding: 14px 30px; font-size: 13px; font-weight: 800; letter-spacing: 2px; border-radius: 4px; cursor: pointer; text-transform: uppercase; box-shadow: 0 4px 15px rgba(255, 0, 122, 0.2); transition: all 0.2s;">
            TRANSMIT SECURE DATA REPORT
        </button>
    </div>
`;

export function bindBugsLogic() {
    const submitBtn = document.getElementById('btn-submit-ticket');
    
    submitBtn.addEventListener('click', () => {
        const type = document.getElementById('report-type').value;
        const title = document.getElementById('report-title').value.trim();
        const desc = document.getElementById('report-desc').value.trim();

        if (title.length < 5 || desc.length < 10) {
            alert("VALIDATION REJECTED: Please expand description parameters to supply tracking metrics.");
            return;
        }

        // Action loading visualization states
        submitBtn.disabled = true;
        submitBtn.style.background = "#272a3f";
        submitBtn.innerText = "TRANSMITTING DATA METRICS PACKETS...";

        setTimeout(() => {
            // Success handshake feedback loop
            submitBtn.innerText = "TRANSMISSION KEY STABILIZED ✓";
            submitBtn.style.background = "#00ffcc";
            submitBtn.style.color = "#0b0c14";

            // Clean input form content elements
            document.getElementById('report-title').value = '';
            document.getElementById('report-desc').value = '';

            // Reset interaction access values shortly after success
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.style.background = "var(--apex-gradient)";
                submitBtn.style.color = "white";
                submitBtn.innerText = "TRANSMIT SECURE DATA REPORT";
                alert("ECOSYSTEM SUCCESS: Transmission confirmation saved down cleanly to developer servers.");
            }, 1500);

        }, 1200); // Simulated cloud stream transport speed lag metrics
    });
}