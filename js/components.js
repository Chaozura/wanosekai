// Composant libellule SVG optimisé
const DragonflyBody = ({ onClick, transformationLevel = 0 }) => {
    const getBodyColor = () => {
        switch(transformationLevel) {
            case 5: return "#DC143C";
            case 6: return "#00BFFF";
            default: return "#a2d2ff";
        }
    };

    const getSegmentColor = () => {
        switch(transformationLevel) {
            case 5: return "#B22222";
            case 6: return "#87CEEB";
            default: return "#bde0fe";
        }
    };

    const getEyeColor = () => {
        switch(transformationLevel) {
            case 5: return "#FF0000";
            case 6: return "#1E90FF";
            default: return "#ff6b6b";
        }
    };

    const getWingColor = () => {
        switch(transformationLevel) {
            case 5: return "#DC143C";
            case 6: return "#00BFFF";
            default: return "#cdeaff";
        }
    };

    const getWingFill = () => {
        switch(transformationLevel) {
            case 5: return "rgba(220, 20, 60, 0.6)";
            case 6: return "rgba(0, 191, 255, 0.5)";
            default: return "rgba(205, 234, 255, 0.5)";
        }
    };

    return (
        <svg viewBox="0 0 200 200" style={{ overflow: 'visible' }} onClick={onClick}>
            <g id="dragonfly-body">
                <path d="M 100 100 L 100 160" stroke={getBodyColor()} strokeWidth="3" strokeLinecap="round" />
                <circle cx="100" cy="110" r="2" fill={getSegmentColor()} />
                <circle cx="100" cy="120" r="2" fill={getSegmentColor()} />
                <circle cx="100" cy="130" r="2" fill={getSegmentColor()} />
                <circle cx="100" cy="140" r="2" fill={getSegmentColor()} />
                <circle cx="100" cy="150" r="2" fill={getSegmentColor()} />
                <circle cx="100" cy="95" r="5" fill={getBodyColor()} />
                <circle cx="97" cy="93" r="2" fill={getEyeColor()} />
                <circle cx="103" cy="93" r="2" fill={getEyeColor()} />
                <path d="M 97 90 L 95 85" stroke={getBodyColor()} strokeWidth="1" strokeLinecap="round" />
                <path d="M 103 90 L 105 85" stroke={getBodyColor()} strokeWidth="1" strokeLinecap="round" />
            </g>
            
            <g id="wings" stroke={getWingColor()} strokeWidth="1.5" fill={getWingFill()}>
                <path className="dragonfly-wing wing-top-left" d="M 100 100 Q 60 80, 20 90 Q 15 95, 25 100 Q 65 95, 100 105 Z" />
                <path className="dragonfly-wing wing-bottom-left" d="M 100 110 Q 60 130, 20 120 Q 15 115, 25 110 Q 65 115, 100 105 Z" />
                <path className="dragonfly-wing wing-top-right" d="M 100 100 Q 140 80, 180 90 Q 185 95, 175 100 Q 135 95, 100 105 Z" />
                <path className="dragonfly-wing wing-bottom-right" d="M 100 110 Q 140 130, 180 120 Q 185 115, 175 110 Q 135 115, 100 105 Z" />
                
                {transformationLevel === 5 && (
                    <>
                        <path className="dragonfly-wing wing-middle-left" d="M 100 105 Q 70 90, 35 95 Q 30 100, 40 105 Q 75 100, 100 110 Z" />
                        <path className="dragonfly-wing wing-middle-right" d="M 100 105 Q 130 90, 165 95 Q 170 100, 160 105 Q 125 100, 100 110 Z" />
                    </>
                )}
            </g>
        </svg>
    );
};

// Composant barre de vie rétro
const HealthBar = () => {
    const state = window.gameState;
    
    const barStyle = {
        background: `linear-gradient(90deg, ${state.getHPBarColor()}, ${state.getHPBarColor()}cc, ${state.getHPBarColor()})`,
        width: `${state.getHPBarWidth()}%`,
        color: state.getHPBarColor()
    };

    return (
        <div className={`health-bar-container ${state.takingDamage ? 'taking-damage' : ''}`}>
            <div className="health-label">❤️ Points de Vie ❤️</div>
            <div className="health-bar-bg">
                <div className={`health-bar-fill ${state.showLevelUp ? 'hp-regen' : ''}`} style={barStyle}></div>
                <div className="health-text">{state.playerHP} / {state.maxHP}</div>
            </div>
            <div className="health-level">
                Niveau: {Math.floor(state.clickCount / 200) + 1} 
                {state.clickCount < 200 || (state.clickCount % 200) > 0 ? 
                    ` - ${200 - (state.clickCount % 200)} clics pour +10 HP` : ''}
            </div>
            
            {state.showLevelUp && (
                <div className="level-up-effect">
                    +10 HP MAX! 🎉
                </div>
            )}
        </div>
    );
};

// Modal de cheat code
const CheatModal = () => {
    const cheat = window.cheatSystem;
    
    if (!window.gameState.showCheatInput) return null;

    return (
        <div className="cheat-modal">
            <div className="cheat-content">
                <div className="cheat-title">🎮 CHEAT CODE ACTIVÉ 🎮</div>
                <div style={{color: '#00aa00', marginBottom: '20px', fontSize: '16px'}}>
                    Entrez le mot de passe pour modifier vos clics
                </div>
                
                <input
                    type="password"
                    className="cheat-input"
                    placeholder="Mot de passe..."
                    value={cheat.password}
                    onChange={(e) => cheat.password = e.target.value}
                    autoFocus
                />
                
                <input
                    type="number"
                    className="cheat-input"
                    placeholder="Nombre de clics désiré..."
                    value={cheat.newClickCount}
                    onChange={(e) => cheat.newClickCount = e.target.value}
                    min="0"
                />
                
                <div className="cheat-buttons">
                    <button 
                        className="cheat-button"
                        onClick={() => cheat.submitCheat()}
                    >
                        Valider
                    </button>
                    <button 
                        className="cheat-button cancel"
                        onClick={() => cheat.closeCheat()}
                    >
                        Annuler
                    </button>
                </div>
            </div>
        </div>
    );
};

// Indicateur de séquence de cheat
const CheatIndicator = () => {
    const cheat = window.cheatSystem;
    
    if (cheat.sequence.length === 0) return null;

    return (
        <div className="cheat-indicator">
            Séquence: {cheat.getSequenceDisplay()} ({cheat.sequence.length}/5)
        </div>
    );
};

// Compteur permanent
const PermanentCounter = () => {
    const state = window.gameState;
    
    const counterStyle = {
        background: getCounterBackground(state.transformationLevel),
        boxShadow: `0 0 20px ${getCounterGlow(state.transformationLevel)}`,
        borderColor: getCounterBorder(state.transformationLevel)
    };

    return (
        <div className="permanent-counter" style={counterStyle}>
            {state.clickCount} clics
            {state.transformationLevel > 0 && ` - ${state.getTransformationLabel()}`}
        </div>
    );
};

// Indicateur de multiplicateur
const MultiplierIndicator = () => {
    const state = window.gameState;
    
    if (state.clickMultiplier <= 1) return null;

    return (
        <div className="multiplier-indicator">
            x{state.clickMultiplier} BONUS! ({state.multiplierTimeLeft}s)
        </div>
    );
};

// Indicateur de bonus actif
const ActiveBonus = () => {
    const state = window.gameState;
    
    if (!state.activeBonus) return null;

    return (
        <div className="active-bonus">
            🔮 {state.activeBonus.name} ({state.bonusTimeLeft}s)
        </div>
    );
};

// Modal de choix de bonus
const BonusModal = () => {
    const state = window.gameState;
    
    if (!state.showBonusChoice) return null;

    return (
        <div className="bonus-modal">
            <div className="bonus-content">
                <div className="bonus-title">✨ RUBY SPELL ACTIVÉ! ✨</div>
                <p style={{color: '#666', marginBottom: '20px', fontSize: '14px'}}>
                    Choisissez votre bonus magique :
                </p>
                <div className="bonus-options">
                    {state.bonusChoices.map((bonus, index) => (
                        <button
                            key={index}
                            className="bonus-button"
                            onClick={() => window.gameLogic.selectBonus(bonus)}
                        >
                            <div style={{fontWeight: 'bold', marginBottom: '5px'}}>
                                {bonus.name}
                            </div>
                            <div style={{fontSize: '12px', opacity: 0.9}}>
                                {bonus.desc}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Contrôles audio
const AudioControls = () => {
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [volume, setVolume] = React.useState(30);

    const toggleMusic = () => {
        const playing = window.audioManager.toggleMusic();
        setIsPlaying(playing);
    };

    const handleVolumeChange = (e) => {
        const newVolume = parseInt(e.target.value);
        setVolume(newVolume);
        window.audioManager.setVolume(newVolume / 100);
    };

    return (
        <div className="audio-controls">
            <button className="audio-button" onClick={toggleMusic}>
                {isPlaying ? '🔊' : '🔇'} Musique
            </button>
            <input 
                type="range" 
                className="volume-slider" 
                min="0" 
                max="100" 
                value={volume}
                onChange={handleVolumeChange}
            />
        </div>
    );
};

// Prompt de dodge
const DodgePrompt = () => {
    const state = window.gameState;
    
    if (!state.showDodgePrompt) return null;

    return (
        <div className="dodge-prompt">
            ⚠️ DODGE! ⚠️<br/>
            <span style={{fontSize: '18px'}}>Appuyez sur [ESPACE]</span>
        </div>
    );
};

// Indicateur de dégâts
const DamageIndicator = () => {
    const state = window.gameState;
    
    if (!state.showDamageIndicator) return null;

    return (
        <div className="damage-indicator">
            💔 -5 PV !
        </div>
    );
};

// Fonctions utilitaires pour les styles
function getCounterBackground(level) {
    const backgrounds = [
        'rgba(255, 215, 0, 0.8)',
        'rgba(255, 215, 0, 0.9)', 
        'rgba(0, 191, 255, 0.9)',
        'rgba(255, 69, 0, 0.9)',
        'rgba(230, 230, 250, 0.9)',
        'rgba(220, 20, 60, 0.9)',
        'rgba(0, 191, 255, 0.9)'
    ];
    return backgrounds[level] || backgrounds[0];
}

function getCounterGlow(level) {
    const glows = ['#FFD700', '#FFD700', '#00BFFF', '#FF4500', '#E6E6FA', '#DC143C', '#00BFFF'];
    return glows[level] || glows[0];
}

function getCounterBorder(level) {
    const borders = ['#FFD700', '#FFD700', '#FFF', '#FFD700', '#FFF', '#FF0000', '#87CEEB'];
    return borders[level] || borders[0];
}
