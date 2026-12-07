# Il Viaggio dei Cinque Sensi

Web-app educativa interattiva per bambini di 6 anni (prima elementare), ottimizzata per **PC, LIM e Tablet**.

## Avvio rapido (Windows / LIM — zero installazioni)
1. Fai doppio clic su **`avvia.bat`**.
2. Si aprirà automaticamente il browser su `http://localhost:8080/`.

*(In alternativa puoi aprire la cartella con VS Code + estensione Live Server o qualsiasi server HTTP statico.)*

## Architettura modulare

```text
il-viaggio-dei-cinque-sensi/
├── index.html                    # Entry point HTML5 + Tailwind CSS + font Fredoka
├── avvia.bat / server.ps1        # Avvio locale 1-click senza Node/Python
├── styles/main.css               # Stile cartoon 3D, layout 16:9 LIM, glow hotspot, coriandoli
└── src/
    ├── assets.js                 # Catalogo centralizzato ASSETS + configurazione 5 mondi
    ├── main.js                   # Bootstrap app, router e collegamento HUD
    ├── core/
    │   ├── AudioManager.js       # Musica 25%, voci/SFX 100%, ducking, zero sovrapposizioni
    │   ├── SpeechManager.js      # Sintesi vocale it-IT coordinata con AudioManager
    │   ├── StorageManager.js     # Salvataggio progressi 5 mondi + 4 missioni in localStorage
    │   └── Router.js             # Cambio scene con pulizia automatica audio/eventi
    ├── components/
    │   ├── Hud.js                # HUD compatto 4 icone (🏠 🗺️ 🔊/🔇 ⛶), nascosto nella Home
    │   ├── MiloVideoPlayer.js    # Player video trasparente di Milo sincronizzato col mute
    │   └── WorldShell.js         # Motore riusabile dei mondi (sfondo, intro Milo, 4 missioni)
    ├── scenes/
    │   ├── HomeScene.js          # Scena 1 – Home con Milo e "INIZIA L'AVVENTURA"
    │   ├── MapScene.js           # Scena 2 – Mappa 16:9 con 5 hotspot, stelle, reset e Festa
    │   └── FinalPartyScene.js    # Scena Finale – Coriandoli, musica, video festaFinale, RIGIOCA
    └── worlds/
        ├── Mondo1Bosco.js        # Il Bosco della Vista (4 segnaposto pronti)
        ├── Mondo2Valle.js        # La Valle dei Suoni (4 segnaposto pronti)
        ├── Mondo3Prato.js        # Il Prato dei Profumi (4 segnaposto pronti)
        ├── Mondo4Orto.js         # L'Orto dei Sapori (4 segnaposto pronti)
        └── Mondo5Spiaggia.js     # La Spiaggia delle Sensazioni (4 segnaposto pronti)
```

## Come aggiungere i mini-giochi nei prossimi step
Ogni file in `src/worlds/MondoX*.js` contiene un array `MISSIONS` con 4 voci.
Per collegare un mini-gioco reale basterà assegnare una funzione `game(container, api)` alla missione corrispondente: `api` fornisce già `audioManager`, `speechManager`, `storageManager`, `completeMission()`, `exitToMissions()` e `goToMap()`.
