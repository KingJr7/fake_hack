import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const hackingMessages = [
    "Initialisation du protocole d'intrusion...",
    "Connexion au serveur cible établie",
    "Bypass du firewall en cours...",
    "████████████ 100% FIREWALL CONTOURNÉ",
    "",
    "Injection SQL détectée... Exploitation en cours",
    "SELECT * FROM users WHERE admin=1...",
    "Accès administrateur obtenu ✓",
    "",
    "Énumération des bases de données...",
    "├── contacts.db (2.4MB)",
    "├── photos.db (14.7GB)",
    "├── videos.db (23.2GB)",
    "├── messages.db (89MB)",
    "├── passwords.db (445KB)",
    "└── banking.db (12MB)",
    "",
    "Déchiffrement des mots de passe...",
    "MD5 Hash: 5d41402abc4b2a76b9719d911017c592",
    "SHA256: e3b0c44298fc1c149afbf4c8996fb924...",
    "Dictionnaire d'attaque chargé: 10M mots",
    "",
    "CRACKING EN COURS:",
    "[████████████████████] 100%",
    "",
    "Établissement du tunnel VPN...",
    "Routage via TOR: 192.168.1.1 -> 10.0.0.1",
    "Connexion sécurisée établie",
    "",
    "Téléchargement des données sensibles...",
    "Photos personnelles... ████████ 14.7GB",
    "Vidéos personnelles... ████████ 23.2GB",
    "Contacts téléphone... ████████ 156KB",
    "Messages WhatsApp... ████████ 45MB",
    "Historique navigation... ████████ 234MB",
    "Mots de passe sauvés... ████████ 12KB",
    "",
    "Implantation du rootkit...",
    "Keylogger installé ✓",
    "Backdoor activée ✓",
    "Persistance assurée ✓",
    "",
    "Effacement des traces...",
    "Logs système supprimés",
    "Cache DNS vidé",
    "Historique shell effacé",
    "",
];

const finalMessageContent = `
    <div class="final-message">
        <h2 class="glitch">🔴 SYSTÈME COMPROMIS 🔴</h2><br>
        <p><strong>Votre téléphone a été piraté par Joyce Kay</strong></p><br>
        <p>⚠️ Toutes vos données personnelles ont été récupérées et stockées dans une base de données distante</p><br>
        <p>📱 Contacts, messages, photos, vidéos, mots de passe</p>
        <p>💳 Informations bancaires et cartes de crédit</p>
        <p>📍 Géolocalisation et historique de navigation</p><br>
        <p class="glitch">Un rootkit a été installé pour maintenir l'accès</p><br>
        <p>⏰ Temps d'intrusion: ${Math.floor(Math.random() * 300 + 120)}s</p>
        <p>🌐 IP d'origine masquée via TOR</p>
        <p>🔒 Chiffrement AES-256 appliqué aux données volées</p><br>
        <p class="warning">VOTRE APPAREIL EST MAINTENANT SOUS CONTRÔLE TOTAL</p>
    </div>
`;

function App() {
    const [lines, setLines] = useState([
        { text: '╔═══════════════════════════════════════════════════════════╗', className: '' },
        { text: '║                     TERMINAL v3.14                      ║', className: '' },
        { text: '╚═══════════════════════════════════════════════════════════╝', className: '' },
        { text: '[<span class="cursor">█</span>]', className: '' },
    ]);
    const terminalRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 @#$%^&*()';
        const columns = Math.floor(canvas.width / 20);
        const drops = [];

        for (let i = 0; i < columns; i++) {
            drops[i] = 1;
        }

        function drawMatrix() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#00ff00';
            ctx.font = '15px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
                ctx.fillText(text, i * 20, drops[i] * 20);

                if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        const matrixInterval = setInterval(drawMatrix, 35);

        return () => clearInterval(matrixInterval);
    }, []);

    useEffect(() => {
        const terminal = terminalRef.current;
        if (terminal) {
            terminal.scrollTop = terminal.scrollHeight;
        }
    }, [lines]);

    useEffect(() => {
        const typeMessage = (message, className = '', delay = 0) => {
            return new Promise(resolve => {
                setTimeout(() => {
                    setLines(prevLines => [...prevLines.slice(0, prevLines.length -1), { text: message, className }, { text: '[<span class="cursor">█</span>]', className: '' }]);
                    resolve();
                }, delay);
            });
        };

        const showHackingSequence = async () => {
            for (let i = 0; i < hackingMessages.length; i++) {
                const message = hackingMessages[i];
                let className = '';
                let delay = Math.random() * 200 + 50;

                if (message.includes('FIREWALL') || message.includes('CRACKING') || message.includes('100%')) {
                    className = 'success';
                    delay = 500;
                } else if (message.includes('ERROR') || message.includes('FAILED')) {
                    className = 'glitch';
                    delay = 300;
                } else if (message.includes('[') && message.includes(']')) {
                    className = 'progress';
                    delay = 100;
                }

                await typeMessage(message, className, delay);
            }

            await typeMessage("", "", 1000);
            await typeMessage("════════════════════════════════════════", "warning", 300);
            await typeMessage("⚠️  INTRUSION TERMINÉE AVEC SUCCÈS  ⚠️", "warning", 500);
            await typeMessage("════════════════════════════════════════", "warning", 300);
            await typeMessage("", "", 500);

            await typeMessage(finalMessageContent, "", 1000);

            for (let i = 0; i < 10; i++) {
                await typeMessage(">>> ACCÈS MAINTENU <<<", "glitch", 200);
                await new Promise(resolve => setTimeout(resolve, 300));
            }
        };

        setTimeout(showHackingSequence, 2000);
    }, []);


    return (
        <div>
            <canvas ref={canvasRef} className="matrix-bg"></canvas>
            <div ref={terminalRef} className="terminal">
                {lines.map((line, index) => (
                    <div key={index} className={`line ${line.className}`} dangerouslySetInnerHTML={{ __html: line.text }}></div>
                ))}
            </div>
        </div>
    );
}

export default App;