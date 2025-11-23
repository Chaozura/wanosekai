const Dragonfly = () => {
    const styles = `
        .dragonfly-container {
            width: 200px;
            height: 200px;
            animation: hover 4s ease-in-out infinite;
        }

        @keyframes hover {
            0% { transform: translate(0, 0); }
            25% { transform: translate(5px, -10px) rotate(1deg); }
            50% { transform: translate(0, 0) rotate(-1deg); }
            75% { transform: translate(-5px, 10px) rotate(0deg); }
            100% { transform: translate(0, 0); }
        }

        .dragonfly-wing {
            transform-origin: 100px 100px; /* Point de connexion au corps */
            animation-duration: 0.15s;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
            animation-direction: alternate;
        }

        .wing-top-left { animation-name: flap-up; }
        .wing-bottom-left { animation-name: flap-down; animation-delay: 0.05s; }
        .wing-top-right { animation-name: flap-up; }
        .wing-bottom-right { animation-name: flap-down; animation-delay: 0.05s; }

        @keyframes flap-up {
            from { transform: rotateZ(20deg); opacity: 0.8; }
            to { transform: rotateZ(-15deg); opacity: 1; }
        }

        @keyframes flap-down {
            from { transform: rotateZ(-20deg); opacity: 0.8; }
            to { transform: rotateZ(15deg); opacity: 1; }
        }
    `;

    return (
        <>
            <style>{styles}</style>
            <div className="dragonfly-container">
                <svg viewBox="0 0 200 200" style={{ overflow: 'visible' }}>
                    <g id="dragonfly-body">
                        {/* Corps */}
                        <path d="M 100 100 L 100 160" stroke="#a2d2ff" strokeWidth="3" strokeLinecap="round" />
                        {/* Tête */}
                        <circle cx="100" cy="95" r="5" fill="#bde0fe" />
                    </g>
                    
                    {/* Ailes */}
                    <g id="wings" stroke="#cdeaff" strokeWidth="1.5" fill="rgba(205, 234, 255, 0.5)">
                        {/* Ailes gauches */}
                        <path className="dragonfly-wing wing-top-left" d="M 100 100 Q 60 80, 20 90 Z" />
                        <path className="dragonfly-wing wing-bottom-left" d="M 100 110 Q 60 130, 20 120 Z" />
                        
                        {/* Ailes droites */}
                        <path className="dragonfly-wing wing-top-right" d="M 100 100 Q 140 80, 180 90 Z" />
                        <path className="dragonfly-wing wing-bottom-right" d="M 100 110 Q 140 130, 180 120 Z" />
                    </g>
                </svg>
            </div>
        </>
    );
};
