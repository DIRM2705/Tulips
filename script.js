(function() {
    const bouquet = document.getElementById('bouquet');
    const overlay = document.getElementById('cardOverlay');
    const closeBtn = document.getElementById('closeCardBtn');
    const card = document.getElementById('notebookCard');

    const tulipConfig = [];
    const numTulips = 15; 
    const startRadius = 3;

    for (let i = 0; i < numTulips; i++) {
        const angleDeg = -90 + (i / (numTulips - 1)) * 180;
        const angleRad = (angleDeg * Math.PI) / 180;

        const startX = Math.cos(angleRad) * startRadius;
        const startY = Math.sin(angleRad) * startRadius;

        const spreadMultiplier = 100; 
        const xOffset = Math.sin(angleRad) * spreadMultiplier; 

        const yOffset = -Math.cos(angleRad) * 25; 

        const rotation = angleDeg * 0.65; 

        const distFromCenter = Math.abs(xOffset) / spreadMultiplier;
        const scale = 1.0 - (distFromCenter * 0.3); 
        
        const stemHeight = 100 + (Math.cos(angleRad) * 40);

        const delay = distFromCenter * 0.8;

        tulipConfig.push({
            id: i,
            startX: startX,
            startY: startY,
            x: xOffset,
            y: yOffset,
            rot: rotation,
            scale: scale,
            z: Math.floor(scale * 10), 
            stemHeight: stemHeight,
            delay: delay
        });
    }

    const centerIndex = Math.floor(numTulips / 2);

    tulipConfig.forEach(config => {
        if (config.id === centerIndex) {
            config.z = 50; 
        }
    });

    tulipConfig.sort((a, b) => a.z - b.z);

    tulipConfig.forEach((config, index) => {
        const tulip = document.createElement('div');
        tulip.className = 'tulip';
        
        tulip.style.transform = `translate(${config.startX}px, ${config.startY}px) translateX(${config.x}px) translateY(${config.y}px) rotate(${config.rot}deg) scale(${config.scale})`;
        tulip.style.zIndex = config.z;
        
        if (config.scale < 0.85) {
            tulip.style.filter = 'brightness(0.7) drop-shadow(0 5px 10px rgba(0,0,0,0.2))';
        } else if (config.scale < 0.95) {
            tulip.style.filter = 'brightness(0.85) drop-shadow(0 8px 15px rgba(0,0,0,0.15))';
        } else {
            tulip.style.filter = 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))';
        }

        tulip.style.setProperty('--stem-height', `${config.stemHeight}px`);

        tulip.innerHTML = `
            <div class="stem-container">
                <div class="stem" style="animation-delay: ${config.delay}s;"></div>
                <div class="leaf" style="animation-delay: ${config.delay + 0.2}s;"></div>
                <div class="leaf right" style="animation-delay: ${config.delay + 0.3}s;"></div>
                <div class="flower" style="animation-delay: ${config.delay + 0.5}s;">
                    <div class="flower-inner"></div>
                </div>
            </div>
        `;

        if (config.id === centerIndex) {
            const letterBtn = document.createElement('button');
            letterBtn.className = 'letter-btn';
            letterBtn.id = 'letterButton';
            letterBtn.innerHTML = `
                <svg width="95" height="76" viewBox="0 0 24 24" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" fill="#ffffff" />
                    <path d="M2 6 l10 7 10 -7" fill="none" />
                </svg>
            `;
            letterBtn.style.animationDelay = `${config.delay + 1.5}s`;
            tulip.appendChild(letterBtn);
        }

        bouquet.appendChild(tulip);
    });

    const letterBtn = document.getElementById('letterButton');

    function openCard() {
        overlay.classList.add('show');
        card.style.transform = 'rotate(0.5deg)';
    }

    function closeCard() {
        overlay.classList.remove('show');
    }

    if (letterBtn) {
        letterBtn.addEventListener('click', openCard);
    }
    closeBtn.addEventListener('click', closeCard);

    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeCard();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && overlay.classList.contains('show')) {
            closeCard();
        }
    });

    card.addEventListener('click', function(e) {
        e.stopPropagation();
    });
})();