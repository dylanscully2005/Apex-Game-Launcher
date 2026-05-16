const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('vertexAPI', {
    bootSimulation: () => ipcRenderer.send('launch-simulation'),
    
    // Securely pull variables from the Node process environment
    getEnv: () => ({
        supabaseUrl: process.env.SUPABASE_URL,
        supabaseKey: process.env.SUPABASE_ANON_KEY
    })
});