export const libraryHTML = (ApexLink) => `
    <div class="view-header" style="margin-bottom: 40px;">
        <h2 style="font-size: 32px; margin: 0; color: #fff;">SOFTWARE LIBRARY</h2>
        <p style="color: #8f94a0; margin: 5px 0 0 0;">Validated system asset licenses tied to ${ApexLink.currentUser}.</p>
    </div>
    <div style="padding: 40px; background-color: #0f1115; border: 1px dashed #242933; border-radius: 6px; text-align: center;">
        <span style="color: #8f94a0; font-size: 14px;">Your library is currently empty. Assets will appear here once the marketplace is live.</span>
    </div>
`;