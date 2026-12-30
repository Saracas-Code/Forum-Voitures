import "../styles/Voiture.css";

/**
 * La voiture des pages de connexion et d'inscription.
 * Sa plaque affiche le login pendant qu'on l'écrit.
 * feux : "eteints", "veilleuses", "phares" ou "warning" (quand le serveur refuse l'accès).
 */
const Voiture = ({ login, feux }) => {
    const plaque = (login || "FORUM").toUpperCase().slice(0, 10);

    return (
        <div className={`scene scene--${feux}`} aria-hidden="true">
            <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <linearGradient id="carrosserie" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#3b4350" />
                        <stop offset="0.5" stopColor="#1e232b" />
                        <stop offset="1" stopColor="#0d1014" />
                    </linearGradient>
                    <linearGradient id="vitre" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#5a6a80" />
                        <stop offset="0.45" stopColor="#1a2029" />
                        <stop offset="1" stopColor="#10141a" />
                    </linearGradient>
                    <radialGradient id="halo">
                        <stop offset="0" stopColor="#fff" />
                        <stop offset="0.16" stopColor="#dbe8ff" stopOpacity="0.75" />
                        <stop offset="1" stopColor="#7ea6ff" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="orange">
                        <stop offset="0" stopColor="#ffd9a0" />
                        <stop offset="0.2" stopColor="#ff9500" stopOpacity="0.85" />
                        <stop offset="1" stopColor="#ff7a00" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="faisceau" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#dfe9ff" stopOpacity="0.55" />
                        <stop offset="1" stopColor="#dfe9ff" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* La route */}
                <path className="route" d="M-400 460H1200V900H-400Z" />
                <path className="ligne" d="M392 474h16l4 26h-24ZM385 520h30l8 44h-46ZM372 590h56l10 60h-76Z" />
                <ellipse cx="400" cy="464" rx="300" ry="16" fill="#000" opacity="0.7" />

                {/* Pneus */}
                <path d="M140 380h84v76q0 10-10 10h-62q-12 0-12-12ZM576 380h84v74q0 12-12 12h-62q-10 0-10-10Z" fill="#07080a" />

                {/* Rétroviseurs */}
                <path d="M166 214q-46-10-56 12-4 20 20 24l44-4ZM634 214q46-10 56 12 4 20-20 24l-44-4Z" fill="#1b2028" />

                {/* Carrosserie */}
                <path d="M400 104c-92 0-142 6-162 22-22 18-42 62-60 104-28 16-46 44-50 82-4 40-2 76 4 96 4 16 16 22 34 22h468c18 0 30-6 34-22 6-20 8-56 4-96-4-38-22-66-50-82-18-42-38-86-60-104-20-16-70-22-162-22Z" fill="url(#carrosserie)" />
                <path d="M400 122c-84 0-128 5-146 18-16 12-34 46-50 84 50-10 118-14 196-14s146 4 196 14c-16-38-34-72-50-84-18-13-62-18-146-18Z" fill="url(#vitre)" />
                <path d="M270 212 318 124M300 211l42-88" stroke="#fff" strokeWidth="9" opacity="0.07" />

                {/* Capot */}
                <path d="M178 230c60-14 142-18 222-18s162 4 222 18M236 232c10 26 18 40 34 52M564 232c-10 26-18 40-34 52" fill="none" stroke="#6b7788" strokeWidth="2" opacity="0.65" />

                {/* Calandre et plaque */}
                <path d="M262 306h276l-20 48H282Z" fill="#07090b" />
                <path d="M270 318h260M276 330h248M280 342h240" stroke="#39414d" strokeWidth="2.5" />
                <path d="M172 402h456l-14 22H186Z" fill="#07090b" />
                <g>
                    <rect x="304" y="366" width="192" height="42" rx="5" fill="#fff" />
                    <path d="M309 366h15v42h-15a5 5 0 0 1-5-5v-32a5 5 0 0 1 5-5ZM476 366h15a5 5 0 0 1 5 5v32a5 5 0 0 1-5 5h-15Z" fill="#0a3cc2" />
                    <text x="400" y="397" textAnchor="middle" fontSize={plaque.length > 8 ? 22 : 28}>{plaque}</text>
                </g>

                {/* Optiques */}
                <path className="optique" d="M148 290q50-6 100 20l-8 22q-46 6-92-8-10-16 0-34Z" />
                <path className="optique" d="M652 290q-50-6-100 20l8 22q46 6 92-8 10-16 0-34Z" />
                <path className="led" d="M156 298q44-4 84 16" />
                <path className="led" d="M644 298q-44-4-84 16" />
                <path className="clignotant" d="M154 320q38 10 80 8M646 320q-38 10-80 8" />

                {/* Lumière */}
                <g className="faisceaux">
                    <path d="M160 318-120 640H330L240 320Z" fill="url(#faisceau)" />
                    <path d="M640 318 920 640H470L560 320Z" fill="url(#faisceau)" />
                    <circle cx="198" cy="311" r="150" fill="url(#halo)" />
                    <circle cx="602" cy="311" r="150" fill="url(#halo)" />
                </g>
                <g className="warnings">
                    <circle cx="190" cy="320" r="120" fill="url(#orange)" />
                    <circle cx="610" cy="320" r="120" fill="url(#orange)" />
                </g>
            </svg>
        </div>
    );
};

export default Voiture;
