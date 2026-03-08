document.addEventListener('DOMContentLoaded', function() {
    const initUnderwaterAnimation = () => {
        const scene = document.getElementById('global-underwater-scene');
        if (!scene) return;
        
        createJellyfish(4);
        createBubbles(15, 'small');
        createBubbles(8, 'large');
        
        createFish(2, 'medium', 'left-to-right');
        createFish(2, 'small', 'left-to-right');
        createFish(1, 'medium', 'right-to-left');
        
        function createJellyfish(count) {
            const jellyfishColors = ['#ADD8E6', '#FFC0CB'];
            
            for (let i = 0; i < count; i++) {
                const jellyfish = document.createElement('div');
                jellyfish.className = 'jellyfish';
                jellyfish.style.left = `${Math.random() * 90 + 5}%`;
                jellyfish.style.animationDuration = `${15000 + Math.random() * 10000}ms`;
                jellyfish.style.animationDelay = `${Math.random() * 15000}ms`;
                
                const jellyfishColor = jellyfishColors[Math.floor(Math.random() * jellyfishColors.length)];
                
                jellyfish.innerHTML = `
                <svg viewBox="0 0 27 45">
                    <g fill="none" fill-rule="evenodd">
                    <path fill="${jellyfishColor}" d="M0 13.57c0 .3 0 .57.03.85l.05.52c0 .62.5 1.13 1.13 1.13h24.63c.55 0 .98-.4 1.1-.9l.07-.75.02-.85C27 6.07 20.96 0 13.5 0S0 6.08 0 13.57z"></path>
                    <path class="js-path" d="M19.5 15.54V43.5"></path>
                    <path class="js-path" d="M13.5 15.54V43.5"></path>
                    <path class="js-path" d="M7.5 15.54V43.5"></path>
                    <path class="js-arm" stroke="${jellyfishColor}" stroke-linecap="round" stroke-width="1.5" d="M 19.5 15.54 Q 21.1764 22.53 19.5 29.52 Q 17.8236 36.51 19.5 43.5">
                        <animate attributeName="d" begin="0s" dur="2.5s" repeatCount="indefinite" values="M19.5,15.539999961853027Q23.5,22.53000020980835,19.5,29.520000457763672Q15.5,36.510000228881836,19.5,43.5;M19.5,15.539999961853027Q15.5,22.53000020980835,19.5,29.520000457763672Q23.5,36.510000228881836,19.5,43.5;M19.5,15.539999961853027Q23.5,22.53000020980835,19.5,29.520000457763672Q15.5,36.510000228881836,19.5,43.5"></animate>
                    </path>
                    <path class="js-arm" stroke="${jellyfishColor}" stroke-linecap="round" stroke-width="1.5" d="M 13.5 15.54 Q 12.0764 22.53 13.5 29.52 Q 14.9236 36.51 13.5 43.5">
                        <animate attributeName="d" begin="0s" dur="3.5s" repeatCount="indefinite" values="M13.5,15.539999961853027Q17.500000476837148,22.529999936940172,13.500000953674316,29.520000457763672Q9.500000476837167,36.50999995601364,13.5,43.5;M13.5,15.539999961853027Q9.500000476837167,22.530000482676527,13.500000953674316,29.520000457763672Q17.500000476837148,36.510000501750035,13.5,43.5;M13.5,15.539999961853027Q17.500000476837148,22.529999936940172,13.500000953674316,29.520000457763672Q9.500000476837167,36.50999995601364,13.5,43.5"></animate>
                    </path>
                    <path class="js-arm" stroke="${jellyfishColor}" stroke-linecap="round" stroke-width="1.5" d="M 7.5 15.54 Q 8.97642 22.53 7.5 29.52 Q 6.02358 36.51 7.5 43.5">
                        <animate attributeName="d" begin="0s" dur="4.5s" repeatCount="indefinite" values="M7.5,15.539999961853027Q11.500000238418576,22.53000007337426,7.500000476837158,29.520000457763672Q3.5000002384185818,36.51000009244774,7.5,43.5;M7.5,15.539999961853027Q3.5000002384185818,22.53000034624244,7.500000476837158,29.520000457763672Q11.500000238418576,36.51000036531593,7.5,43.5;M7.5,15.539999961853027Q11.500000238418576,22.53000007337426,7.500000476837158,29.520000457763672Q3.5000002384185818,36.51000009244774,7.5,43.5"></animate>
                    </path>
                    </g>
                </svg>
                `;
                
                scene.appendChild(jellyfish);
            }
        }
        
        function createBubbles(count, size) {
            for (let i = 0; i < count; i++) {
                const bubble = document.createElement('div');
                bubble.className = `bubble bubble--${size}`;
                bubble.style.left = `${Math.random() * 90 + 5}%`;
                
                const duration = size === 'small' ? 
                9000 + Math.random() * 6000 : 
                12000 + Math.random() * 8000;
                
                bubble.style.animationDuration = `${duration}ms`;
                bubble.style.animationDelay = `${Math.random() * 10000}ms`;
                
                bubble.innerHTML = `
                <svg viewBox="0 0 32 32">
                    <path fill="currentColor" fill-rule="evenodd" d="M16 32C7.16 32 0 24.84 0 16S7.16 0 16 0s16 7.16 16 16-7.16 16-16 16zM13.7 5.05c-1.6.5-3.08 1.35-4.42 2.5-1.35 1.16-2.4 2.5-3.17 4-.23.5-.03 1.1.46 1.34.5.23 1.1.03 1.34-.46.64-1.27 1.53-2.4 2.68-3.38 1.15-.98 2.4-1.7 3.73-2.12.54-.17.83-.73.66-1.26-.17-.53-.73-.82-1.26-.65z"></path>
                </svg>
                `;
                
                scene.appendChild(bubble);
            }
        }
        
        function createFish(count, size, direction) {
            // Fish color options
            const fishColors = ['#4AADE0', '#ADD8E6'];
            
            for (let i = 0; i < count; i++) {
                const fish = document.createElement('div');
                fish.className = `fish fish--${size} fish--${direction}`;
                
                fish.style.bottom = `${Math.random() * 80 + 10}%`;
                
                const duration = size === 'small' ? 
                35000 + Math.random() * 15000 : 
                45000 + Math.random() * 15000;
                
                fish.style.animationDuration = `${duration}ms`;
                fish.style.animationDelay = `${Math.random() * 15000}ms`;
                
                const fishColor = fishColors[Math.floor(Math.random() * fishColors.length)];
                
                if (size === 'small') {
                    fish.style.opacity = '0.85';
                } else {
                    fish.style.opacity = '0.7';
                }
                
                fish.innerHTML = `
                <svg viewBox="0 0 87 39">
                    <path d="M67.4 19.5H87C76.5 6.5 65.7 0 54.5 0S31.8 4.5 20 14c-2-4-5-7-8-9.6C9 2.2 5.3.8 1 .2.4.2 0 .4 0 .8v.5c2 3.3 3.2 6.3 4 9 1 3 1.6 6 2 9.2h53c-.7-1-1.2-2-1.2-3.2 0-2.8 2.4-5 5.3-5 3 0 5.4 2.2 5.4 5 0 1.2-.4 2.3-1 3.2H87C76.5 32.5 65.7 39 54.5 39S31.8 34.5 20 25c-2.2 3.8-5 7-8 9.5-3 2.3-6.6 3.7-11 4.3-.5 0-1-.2-1-.6v-.5c2-3.3 3.2-6.3 4-9 1-3 1.6-6 2-9.2h53c1 1.2 2.4 2 4 2 1.7 0 3.2-.8 4.2-2z" fill="${fishColor}" fill-rule="evenodd"></path>
                </svg>
                `;
                
                scene.appendChild(fish);
            }
        }
    };
    
    initUnderwaterAnimation();
});