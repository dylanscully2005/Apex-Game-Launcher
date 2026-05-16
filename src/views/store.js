import { ApexLink } from '../js/apex-link.js';
import { renderContent } from '../js/app.js';

let activeListingId = null; // System memory container tracking single-page views

export function resetStoreView() {
    activeListingId = null;
}

export const storeHTML = (ApexLink) => {
    const systemDate = new Date();
    
    // =========================================================
    // RENDER ROUTE: XBOX-STYLE SINGLE APP PRODUCT DETAILS PAGE
    // =========================================================
    if (activeListingId && !ApexLink.isAdmin) {
        const item = ApexLink.storeCatalog.find(p => p.id === activeListingId);
        if (!item) return '<p style="color:red;">Asset resolution failure.</p>';

        const revealThreshold = item.priceRevealDate ? new Date(item.priceRevealDate) : new Date("2026-12-31");
        const priceCurrentlyHidden = systemDate < revealThreshold;
        const appIsLive = item.buttonState.toUpperCase() === 'LAUNCH';

        return `
            <div style="margin-bottom: 25px; display: flex; align-items: center;">
                <button id="btn-back-to-shop" style="background:none; border:none; color:var(--accent-pink); font-weight:800; font-size:11px; letter-spacing:3px; cursor:pointer; outline:none; padding:0; display:flex; align-items:center; gap:8px; transition: opacity 0.2s;">
                    <span>←</span> BACK TO CATALOG
                </button>
            </div>

            <div style="display: grid; grid-template-columns: 1.7fr 1fr; gap: 40px; box-sizing: border-box;">
                
                <div style="display: flex; flex-direction: column; gap: 30px;">
                    
                    <div style="position: relative; width: 100%; height: 260px; background: linear-gradient(180deg, rgba(11,12,20,0) 0%, rgba(11,12,20,1) 100%), #1c1e30; border-radius: 8px; overflow: hidden; display: flex; align-items: flex-end; padding: 30px; box-sizing: border-box; border: 1px solid var(--border-color);">
                        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: radial-gradient(circle at center, rgba(112, 0, 255, 0.15) 0%, transparent 70%); pointer-events: none;"></div>
                        <div style="z-index: 2;">
                            <h2 style="font-size: 42px; font-weight: 900; margin: 0; color: #fff; letter-spacing: -0.5px; text-transform: uppercase; line-height: 1;">${item.title}</h2>
                        </div>
                    </div>

                    <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                        <span style="background: #1c1e30; border: 1px solid var(--border-color); color: #fff; font-size: 10px; font-weight: 800; padding: 6px 12px; border-radius: 4px; letter-spacing: 1px;">OPTIMIZED FOR VERTEX ARCHITECTURE</span>
                        <span style="background: #1c1e30; border: 1px solid var(--border-color); color: #fff; font-size: 10px; font-weight: 800; padding: 6px 12px; border-radius: 4px; letter-spacing: 1px;">APEXLINK CLOUD SECURED</span>
                        <span style="background: rgba(255, 0, 122, 0.1); border: 1px solid var(--accent-pink); color: var(--accent-pink); font-size: 10px; font-weight: 800; padding: 6px 12px; border-radius: 4px; letter-spacing: 1px;">${item.hardwareTest.toUpperCase()}</span>
                    </div>

                    <div>
                        <h4 style="color: #fff; font-size: 12px; font-weight: 800; letter-spacing: 2px; margin: 0 0 12px 0; border-left: 3px solid var(--accent-purple); padding-left: 10px;">DESCRIPTION</h4>
                        <p style="color: var(--text-muted); font-size: 14px; line-height: 1.7; margin: 0; text-align: justify;">${item.description}</p>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div style="background: var(--panel-surface); border: 1px solid var(--border-color); padding: 20px; border-radius: 6px;">
                            <span style="color: var(--text-muted); font-size: 11px; display: block; margin-bottom: 4px; font-weight: 700;">FILE SIZE</span>
                            <span style="color: #fff; font-size: 16px; font-weight: 800;">${appIsLive ? item.gameSize || '45 GB' : 'TBD - Pending Launch Deployment'}</span>
                        </div>
                        <div style="background: var(--panel-surface); border: 1px solid var(--border-color); padding: 20px; border-radius: 6px;">
                            <span style="color: var(--text-muted); font-size: 11px; display: block; margin-bottom: 4px; font-weight: 700;">COMMUNITY RATING</span>
                            <span style="color: #fff; font-size: 16px; font-weight: 800; display: flex; align-items: center; gap: 6px;">
                                ${appIsLive ? '★ 4.9 <span style="color: var(--text-muted); font-size: 12px; font-weight: normal;">(Excellent)</span>' : 'Pending Client Launch'}
                            </span>
                        </div>
                    </div>

                    <div style="background: var(--panel-surface); border: 1px solid var(--border-color); border-radius: 6px; padding: 24px;">
                        <h4 style="color: #fff; font-size: 12px; font-weight: 800; letter-spacing: 2px; margin: 0 0 15px 0;">RECENT ECOSYSTEM FEEDBACK</h4>
                        <p style="margin: 0; font-style: italic; font-size: 13px; color: var(--text-muted); line-height: 1.6;">
                            ${appIsLive ? item.reviews || '"Telemetry stream rates capture sub-millisecond shifting maps flawlessly across testing clusters."' : '"Ecosystem user data, stability scores, and performance metrics will populate here as soon as developer deployment validation channels open up live on-grid."'}
                        </p>
                    </div>
                </div>

                <div style="display: flex; flex-direction: column; gap: 20px;">
                    <div style="background: var(--panel-surface); border: 1px solid var(--border-color); padding: 30px; border-radius: 8px; box-shadow: 0 10px 40px rgba(0,0,0,0.6); position: sticky; top: 0;">
                        
                        <div style="border-bottom: 1px solid var(--border-color); padding-bottom: 20px; margin-bottom: 25px; display: flex; flex-direction: column; gap: 14px;">
                            <div>
                                <span style="color: var(--text-muted); font-size: 10px; font-weight: 800; display: block; margin-bottom: 2px; letter-spacing: 1px;">PRE-ORDER WINDOW</span>
                                <span style="color: #00ffcc; font-size: 15px; font-weight: 800;">${item.preOrderDate}</span>
                            </div>
                            <div>
                                <span style="color: var(--text-muted); font-size: 10px; font-weight: 800; display: block; margin-bottom: 2px; letter-spacing: 1px;">TARGET RELEASE WINDOW</span>
                                <span style="color: var(--accent-pink); font-size: 15px; font-weight: 800;">${item.releaseDate}</span>
                            </div>
                        </div>

                        <div style="margin-bottom: 25px; display: flex; flex-direction: column; gap: 4px;">
                            <span style="color: var(--text-muted); font-size: 11px; font-weight: 700;">ACQUISITION VALUE</span>
                            <div style="font-size: 32px; font-weight: 900; color: #fff; letter-spacing: -1px;">
                                ${priceCurrentlyHidden ? '<span style="background: var(--apex-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size: 16px; font-weight: 900; letter-spacing: 1px;">REVEALING AT PRE-ORDER</span>' : item.price}
                            </div>
                        </div>

                        <button disabled style="width: 100%; background: transparent; border: 1px solid var(--text-muted); color: var(--text-muted); padding: 16px; border-radius: 4px; font-size: 14px; font-weight: 900; cursor: not-allowed; letter-spacing: 2px; text-transform: uppercase; transition: all 0.2s;">
                            ${item.buttonState}
                        </button>

                        <div style="margin-top: 30px; display: flex; flex-direction: column; gap: 12px; border-top: 1px solid var(--border-color); padding-top: 20px; font-size: 12px; color: var(--text-muted);">
                            <div style="display: flex; align-items: center; gap: 10px;"><span style="color: #00ffcc; font-weight:bold;">✓</span> Single-license lifetime ownership handle</div>
                            <div style="display: flex; align-items: center; gap: 10px;"><span style="color: #00ffcc; font-weight:bold;">✓</span> Cloud profile cross-save integration synchronized</div>
                            <div style="display: flex; align-items: center; gap: 10px;"><span style="color: #00ffcc; font-weight:bold;">✓</span> Native diagnostic telemetry interface ready</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // =========================================================
    // RENDER ROUTE: STANDARD GRID SHOP CATALOG VIEW
    // =========================================================
    let html = `
        <div class="view-header" style="margin-bottom: 40px; display: flex; justify-content: space-between; align-items: flex-end;">
            <div>
                <h2 style="font-size: 32px; margin: 0; color: #fff;">ECOSYSTEM SHOP</h2>
                <p style="color: var(--text-muted); margin: 5px 0 0 0;">${ApexLink.isAdmin ? 'ADMIN MODE: Edit Storefront Data' : 'Select an application catalog listing to resolve full product details.'}</p>
            </div>
            ${ApexLink.isAdmin ? '<div style="color: var(--accent-pink); font-weight: bold; font-size: 14px; letter-spacing: 1px;">⚙️ ADMIN EDIT MODE</div>' : ''}
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
    `;

    ApexLink.storeCatalog.forEach(item => {
        if (ApexLink.isAdmin) {
            html += `
                <div style="background: var(--panel-surface); border: 1px solid var(--accent-pink); border-radius: 8px; padding: 20px;">
                    <h3 style="margin: 0 0 15px 0; color: var(--accent-pink);">Editing: ${item.imageText}</h3>
                    <input type="text" id="title-${item.id}" value="${item.title}" style="width: 100%; margin-bottom: 10px; background: var(--panel-darkest); border: 1px solid var(--border-color); color: white; padding: 8px; box-sizing: border-box;">
                    <textarea id="desc-${item.id}" style="width: 100%; height: 50px; margin-bottom: 10px; background: var(--panel-darkest); border: 1px solid var(--border-color); color: white; padding: 8px; resize: none; box-sizing: border-box;">${item.description}</textarea>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                        <input type="text" id="price-${item.id}" value="${item.price}" placeholder="Std Price" style="width:100%; background:var(--panel-darkest); border:1px solid var(--border-color); color:white; padding:8px; box-sizing:border-box;">
                        <input type="text" id="btn-${item.id}" value="${item.buttonState}" placeholder="Btn Text" style="width:100%; background:var(--panel-darkest); border:1px solid var(--border-color); color:white; padding:8px; box-sizing:border-box;">
                        <input type="text" id="hw-${item.id}" value="${item.hardwareTest}" placeholder="HW Status" style="width:100%; background:var(--panel-darkest); border:1px solid var(--border-color); color:white; padding:8px; box-sizing:border-box;">
                        <input type="text" id="pre-${item.id}" value="${item.preOrderDate}" placeholder="PreOrder Date" style="width:100%; background:var(--panel-darkest); border:1px solid var(--border-color); color:white; padding:8px; box-sizing:border-box;">
                        <input type="text" id="rel-${item.id}" value="${item.releaseDate}" placeholder="Release Date" style="width:100%; background:var(--panel-darkest); border:1px solid var(--border-color); color:white; padding:8px; box-sizing:border-box;">
                        <input type="text" id="reveal-${item.id}" value="${item.priceRevealDate || '2026-09-01'}" placeholder="Reveal ISO (YYYY-MM-DD)" style="width:100%; background:var(--panel-darkest); border:1px solid var(--border-color); color:white; padding:8px; box-sizing:border-box;">
                    </div>
                    <button class="save-btn" data-id="${item.id}" style="width: 100%; background: var(--accent-purple); color: white; border: none; padding: 12px; font-weight: bold; cursor: pointer; border-radius: 4px; margin-top: 15px;">SAVE CHANGES TO SERVER</button>
                </div>
            `;
        } else {
            const revealThreshold = item.priceRevealDate ? new Date(item.priceRevealDate) : new Date("2026-12-31");
            const priceCurrentlyHidden = systemDate < revealThreshold;

            html += `
                <div class="product-card-tile" data-id="${item.id}" style="background: var(--panel-surface); border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; cursor: pointer; transition: all 0.2s;">
                    <div style="height: 120px; background: var(--panel-card); display:flex; align-items:center; justify-content:center; color:var(--border-color); font-weight:900; font-size: 18px; letter-spacing:4px;">${item.imageText}</div>
                    <div style="padding: 20px; flex: 1; display: flex; flex-direction: column; pointer-events:none;">
                        <h3 style="margin: 0 0 5px 0; color: #fff; font-size: 18px;">${item.title}</h3>
                        <p style="color: var(--text-muted); font-size: 12px; line-height: 1.5; margin: 0 0 15px 0;">${item.description}</p>
                        <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-size: 16px; font-weight: 900; color: var(--accent-pink);">
                                ${priceCurrentlyHidden ? '<span style="font-size:11px; letter-spacing:1px; color:var(--text-muted);">PRICE PENDING</span>' : item.price}
                            </span>
                            <span style="font-size: 11px; color:var(--accent-pink); font-weight:800; letter-spacing:1px;">VIEW DETAILS →</span>
                        </div>
                    </div>
                </div>
            `;
        }
    });

    html += `</div>`;
    return html;
};

export function bindStoreLogic() {
    if (ApexLink.isAdmin) {
        document.querySelectorAll('.save-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const newData = {
                    title: document.getElementById(`title-${id}`).value,
                    description: document.getElementById(`desc-${id}`).value,
                    price: document.getElementById(`price-${id}`).value,
                    buttonState: document.getElementById(`btn-${id}`).value,
                    hardwareTest: document.getElementById(`hw-${id}`).value,
                    preOrderDate: document.getElementById(`pre-${id}`).value,
                    releaseDate: document.getElementById(`rel-${id}`).value,
                    priceRevealDate: document.getElementById(`reveal-${id}`).value
                };

                ApexLink.updateStoreItem(id, newData);
                e.target.style.backgroundColor = "#00ffcc";
                e.target.style.color = "#0b0c14";
                e.target.innerText = "DATABASE UPDATED!";
                setTimeout(() => { renderContent('store'); }, 600);
            });
        });
    }

    if (!ApexLink.isAdmin) {
        const backBtn = document.getElementById('btn-back-to-shop');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                activeListingId = null;
                renderContent('store');
            });
            backBtn.addEventListener('mouseenter', () => { backBtn.style.opacity = '0.8'; });
            backBtn.addEventListener('mouseleave', () => { backBtn.style.opacity = '1'; });
        }

        document.querySelectorAll('.product-card-tile').forEach(tile => {
            tile.addEventListener('click', (e) => {
                activeListingId = e.currentTarget.getAttribute('data-id');
                renderContent('store');
            });
            tile.addEventListener('mouseenter', () => {
                tile.style.borderColor = 'var(--accent-purple)';
                tile.style.transform = 'translateY(-2px)';
            });
            tile.addEventListener('mouseleave', () => {
                tile.style.borderColor = 'var(--border-color)';
                tile.style.transform = 'translateY(0)';
            });
        });
    }
}