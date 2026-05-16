// Stream the live production Database SDK directly into the launcher
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

// ==========================================
// 1. SECURELY FETCH ENV KEYS FROM BACKEND
// ==========================================
const env = window.vertexAPI.getEnv();
const SUPABASE_URL = env.supabaseUrl;
const SUPABASE_ANON_KEY = env.supabaseKey;

// Structural safety warning if keys are missing from the .env file
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.error("⚠️ SYSTEM WARNING: .env keys failed to load across the context bridge. Check your .env file.");
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const ApexLink = {
    currentUser: null,
    isAdmin: false,
    ownedLicenses: [], 
    
    userProfile: {
        displayName: '',
        email: '',
        region: 'Global'
    },

    restrictedWords: ['fuck', 'shit', 'bitch', 'asshole', 'cunt', 'dick', 'admin', 'moderator', 'system'],

    // Fallback storefront catalog metadata
    storeCatalog: [
        {
            id: 'apex-precision',
            imageText: 'APEX_PRECISION',
            title: 'Apex Precision',
            description: 'The uncompromising 1000Hz motorsport simulation.',
            price: '£39.99',
            foundersPrice: '£69.99',
            buttonState: 'COMING SOON',
            releaseDate: 'TBA 2026',
            preOrderDate: 'TBA',
            hardwareTest: 'Pass - 1000Hz Validated',
            hasEditions: true
        },
        {
            id: 'pitlane',
            imageText: 'PITLANE',
            title: 'Pitlane',
            description: 'Advanced telemetry graphing, historical lap comparisons, and live cloud hosting channels.',
            price: '£14.99',
            foundersPrice: 'N/A',
            buttonState: 'COMING SOON',
            releaseDate: 'TBA 2026',
            preOrderDate: 'TBA',
            hardwareTest: 'Stable - Build 0.9',
            hasEditions: false
        }
    ],

    checkProfanity: function(text) {
        const lowerText = text.toLowerCase();
        return this.restrictedWords.some(word => lowerText.includes(word));
    },

    // ==========================================
    // 2. LIVE CLOUD AUTHENTICATION (LOGIN)
    // ==========================================
    login: async function(username, password) {
        // Hardcoded Master Admin Account Protocol
        if (username.toUpperCase() === 'VERTEX_MASTER') {
            if (password === 'AdminLink2026!') { 
                this.currentUser = 'VERTEX_MASTER';
                this.userProfile.displayName = 'Vertex Master';
                this.isAdmin = true;
                return true;
            } else {
                throw new Error("Invalid Admin Authorization Protocol.");
            }
        }

        // Real Live Cloud Sign-In
        const fakeEmail = `${username.trim().toLowerCase()}@apexcore.local`;

        const { data, error } = await supabase.auth.signInWithPassword({
            email: fakeEmail,
            password: password
        });

        if (error) throw new Error(error.message);

        // Map cloud database data directly back to the launcher interface
        this.currentUser = username;
        this.isAdmin = false;
        this.userProfile.displayName = data.user.user_metadata.display_name || username;
        this.userProfile.email = data.user.user_metadata.recovery_email || '';
        this.userProfile.region = data.user.user_metadata.region || 'EU';
        
        return true;
    },

    // ==========================================
    // 3. LIVE CLOUD ACCOUNT CREATION (REGISTER)
    // ==========================================
    register: async function(username, password) {
        if (this.checkProfanity(username)) {
            throw new Error("Username contains restricted language.");
        }

        const fakeEmail = `${username.trim().toLowerCase()}@apexcore.local`;

        const { data, error } = await supabase.auth.signUp({
            email: fakeEmail,
            password: password,
            options: {
                data: {
                    vertex_id: username,
                    display_name: username,
                    region: 'EU',
                    recovery_email: ''
                }
            }
        });

        if (error) throw new Error(error.message);

        this.currentUser = username;
        this.userProfile.displayName = username;
        this.userProfile.region = 'EU';
        this.isAdmin = false;
        
        return true;
    },

    // ==========================================
    // 4. LIVE METADATA PERSISTENCE (SAVE PROFILE)
    // ==========================================
    updateProfile: async function(newName, email, region) {
        if (this.checkProfanity(newName)) {
            throw new Error("Display name flagged by automated filters.");
        }

        // Push updates up to the live cloud profile
        const { data, error } = await supabase.auth.updateUser({
            data: { 
                display_name: newName,
                recovery_email: email,
                region: region
            }
        });

        if (error) throw new Error(error.message);

        this.userProfile.displayName = newName;
        this.userProfile.email = email;
        this.userProfile.region = region;
        
        return "Profile Synced Live";
    },

    logout: async function() {
        await supabase.auth.signOut();
        this.currentUser = null;
        this.isAdmin = false;
        this.ownedLicenses = [];
        this.userProfile = { displayName: '', email: '', region: 'Global' };
    },

    purchaseLicense: async function(licenseId) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // When implementing Stripe/Xsolla payments later, 
                // you will replace this with an API fulfillment check.
                if (!this.ownedLicenses.includes(licenseId)) {
                    this.ownedLicenses.push(licenseId);
                    resolve("Transaction Complete");
                } else {
                    reject("License already owned on this Vertex ID");
                }
            }, 1500);
        });
    },

    updateStoreItem: function(id, newData) {
        const itemIndex = this.storeCatalog.findIndex(item => item.id === id);
        if (itemIndex !== -1) {
            this.storeCatalog[itemIndex] = { ...this.storeCatalog[itemIndex], ...newData };
            return true;
        }
        return false;
    }
};