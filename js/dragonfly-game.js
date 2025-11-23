const DragonflyGame = () => {
    // États React pour forcer les re-renders
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);
    
    // Forcer la mise à jour toutes les 100ms pour une UI fluide
    React.useEffect(() => {
        const interval = setInterval(forceUpdate, 100);
        
        // Initialiser le système de spawn si pas déjà fait
        if (!window.gameLogic) {
            window.gameLogic = new GameLogic();
        }
        
        return () => clearInterval(interval);
    }, []);

    const state = window.gameState;
    
    // Styles dynamiques pour le container
    const dragonflyStyle = {
        width: state.getSize(),
        height: state.getSize()
    };

    const dragonflyClasses = [
        'dragonfly-container',
        state.getTransformationClass(),
        state.isGlowing ? 'glowing' : '',
        state.frozenDragonfly ? 'frozen' : ''
    ].filter(Boolean).join(' ');

    return (
        <>
            {/* Interface utilisateur */}
            <HealthBar />
            <CheatIndicator />
            <CheatModal />
            <PermanentCounter />
            <MultiplierIndicator />
            <ActiveBonus />
            <BonusModal />
            <AudioControls />
            <DodgePrompt />
            <DamageIndicator />

            {/* Éléments de jeu */}
            {/* Œufs */}
            {state.eggs.map(egg => (
                <div
                    key={egg.id}
                    className="egg"
                    style={{
                        left: egg.x + '%',
                        top: egg.y + '%',
                        position: 'fixed',
                        width: '60px',
                        height: '60px',
                        cursor: 'pointer',
                        zIndex: 500,
                        animation: 'egg-glow 2.2s ease-in-out infinite, egg-bounce 0.6s ease-in-out infinite',
                        transition: 'transform 0.3s',
                        borderRadius: '50%'
                    }}
                    onClick={() => window.gameLogic.handleEggClick(egg.id)}
                    title={`Multiplicateur x${Math.min(state.clickMultiplier * 2, 8)} pendant 5s !`}
                >
                    <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(45deg, #fff8dc, #f0e68c, #ffd700)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px',
                        color: '#fff',
                        textShadow: '0 0 5px rgba(0,0,0,0.8)',
                        border: '3px solid #daa520',
                        filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.8))'
                    }}>
                        🥚
                    </div>
                </div>
            ))}

            {/* Ruby Spells */}
            {state.rubySpells.map(ruby => (
                <div
                    key={ruby.id}
                    className="ruby-spell"
                    style={{
                        left: ruby.x + '%',
                        top: ruby.y + '%',
                        position: 'fixed',
                        width: '70px',
                        height: '70px',
                        cursor: 'pointer',
                        zIndex: 600,
                        animation: 'ruby-glow 3s ease-in-out infinite, ruby-rotate 2s linear infinite',
                        transition: 'transform 0.3s'
                    }}
                    onClick={() => window.gameLogic.handleRubySpellClick(ruby.id)}
                    title="Ruby Spell! Cliquez pour obtenir un bonus magique!"
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.15)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                    <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'radial-gradient(circle, #ff1493, #dc143c)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '28px',
                        color: '#fff',
                        textShadow: '0 0 10px rgba(0,0,0,0.8)',
                        boxShadow: '0 0 25px rgba(220, 20, 60, 0.8)',
                        border: '4px solid #ff0000'
                    }}>
                        💎
                    </div>
                </div>
            ))}

            {/* Orbes bleues */}
            {state.blueOrbs.map(orb => (
                <div
                    key={orb.id}
                    className="blue-orb"
                    style={{
                        left: orb.x + '%',
                        animationDelay: `${Math.random() * 0.5}s`,
                        position: 'fixed',
                        width: '35px',
                        height: '35px',
                        background: 'radial-gradient(circle, #00BFFF, #0080FF)',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        zIndex: 550,
                        animation: 'orb-fall 3.5s linear infinite, orb-glow 1.2s ease-in-out infinite',
                        boxShadow: '0 0 20px rgba(0, 191, 255, 0.9)',
                        border: '3px solid #fff'
                    }}
                    onClick={() => window.gameLogic.handleBlueOrbClick(orb.id)}
                    title="+50 clics!"
                />
            ))}

            {/* Écailles d'Azur Scales */}
            {state.scales.map(scale => (
                <div
                    key={scale.id}
                    className={`scale ${state.activeScale?.id === scale.id ? 'attacking' : ''} ${scale.dodged ? 'dodged' : ''}`}
                    style={{
                        left: scale.x + '%',
                        top: scale.y + '%',
                        position: 'fixed',
                        width: '45px',
                        height: '45px',
                        cursor: 'none',
                        zIndex: 650,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(0, 191, 255, 0.4), transparent 70%)',
                        boxShadow: '0 0 20px rgba(0, 191, 255, 0.6)',
                        animation: 'scale-glow 1.2s ease-in-out infinite, scale-spin 2.5s linear infinite'
                    }}
                    title="Écaille d'Azur Scales - Attention!"
                >
                    <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(45deg, #00bfff, #87ceeb)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px',
                        color: '#fff',
                        textShadow: '0 0 5px rgba(0,0,0,0.8)'
                    }}>
                        ⚡
                    </div>
                </div>
            ))}

            {/* Libellule principale */}
            <div 
                className={dragonflyClasses}
                style={dragonflyStyle}
                title={`Cliquez sur la libellule ! (x${state.clickMultiplier}${state.activeBonus?.id === 'triple-clicks' ? ' × 3' : ''} clics)${state.transformationLevel === 6 ? ' - Attention aux écailles!' : ''}`}
            >
                <div onClick={() => window.gameLogic.handleDragonflyClick()}>
                    <DragonflyBody 
                        transformationLevel={state.transformationLevel}
                    />
                </div>
                
                {/* Compteur de clics local */}
                {state.clickCount > 0 && (
                    <div 
                        className="click-counter"
                        style={{
                            position: 'absolute',
                            top: '-60px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: getCounterBackground(state.transformationLevel),
                            color: '#FFF',
                            padding: '12px 18px',
                            borderRadius: '30px',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            pointerEvents: 'none',
                            boxShadow: `0 0 18px ${getCounterGlow(state.transformationLevel)}`,
                            opacity: 1,
                            zIndex: 20,
                            border: `2px solid ${getCounterBorder(state.transformationLevel)}`
                        }}
                    >
                        {state.clickCount} clics {state.clickMultiplier > 1 && `(x${state.clickMultiplier})`}
                    </div>
                )}
                
                {/* Label de transformation */}
                {state.getTransformationLabel() && (
                    <div 
                        className={`transformation-label ${state.getLevelClass()}`}
                        style={{
                            position: 'absolute',
                            top: '-100px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: getTransformationBackground(state.transformationLevel),
                            color: getTransformationTextColor(state.transformationLevel),
                            padding: '10px 25px',
                            borderRadius: '25px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            pointerEvents: 'none',
                            animation: 'pulse-label 2s ease-in-out infinite',
                            whiteSpace: 'nowrap',
                            opacity: 1,
                            zIndex: 20,
                            boxShadow: `0 0 20px ${getCounterGlow(state.transformationLevel)}`,
                            border: `2px solid ${getCounterBorder(state.transformationLevel)}`
                        }}
                    >
                        {state.getTransformationLabel()}
                    </div>
                )}
                
                {/* Bouton reset */}
                {state.transformationLevel > 0 && (
                    <button 
                        className="reset-button"
                        style={{
                            position: 'absolute',
                            bottom: '-90px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: '#4dabf7',
                            color: 'white',
                            border: 'none',
                            padding: '15px 30px',
                            borderRadius: '35px',
                            cursor: 'pointer',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            transition: 'all 0.3s',
                            opacity: 1,
                            zIndex: 20,
                            boxShadow: '0 0 15px rgba(77, 171, 247, 0.6)',
                            border: '2px solid #fff'
                        }}
                        onClick={() => {
                            state.reset();
                            window.gameLogic.cleanup();
                            window.gameLogic = new GameLogic();
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#339af0';
                            e.target.style.transform = 'translateX(-50%) scale(1.08)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = '#4dabf7';
                            e.target.style.transform = 'translateX(-50%) scale(1)';
                        }}
                    >
                        🔄 Reset
                    </button>
                )}
            </div>
        </>
    );
};

// Fonctions utilitaires pour les styles de transformation
function getTransformationBackground(level) {
    const backgrounds = [
        'linear-gradient(45deg, #FFD700, #FFA500)',
        'linear-gradient(45deg, #FFD700, #FFA500)',
        'linear-gradient(45deg, #00BFFF, #87CEEB)',
        'linear-gradient(45deg, #FF4500, #FF6347)',
        'linear-gradient(45deg, #E6E6FA, #C0C0C0)',
        'linear-gradient(45deg, #DC143C, #B22222)',
        'linear-gradient(45deg, #00BFFF, #87CEEB)'
    ];
    return backgrounds[level] || backgrounds[0];
}

function getTransformationTextColor(level) {
    const colors = ['#000', '#000', '#FFF', '#FFF', '#000', '#FFF', '#FFF'];
    return colors[level] || colors[0];
}

// Rendu de l'application
const container = document.getElementById('root');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<DragonflyGame />);
} else {
    console.error('Element root non trouvé!');
}

// Assurer que GameLogic est initialisé au chargement
if (!window.gameLogic) {
    window.gameLogic = new GameLogic();
}
