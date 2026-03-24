document.addEventListener('DOMContentLoaded', () => {
    const sparkleContainer = document.getElementById('sparkle-container');
    const openingScreen = document.getElementById('opening-screen');
    const mainContainer = document.getElementById('main-container');
    const openSurpriseBtn = document.getElementById('open-surprise-btn');
    const giftBox = document.getElementById('gift-box');
    const giftSection = document.getElementById('gift-section');
    const cakeSection = document.getElementById('cake-section');
    const cutCakeBtn = document.getElementById('cut-cake-btn');
    const messageCard = document.getElementById('message-card');
    const finalScreen = document.getElementById('final-screen');
    const birthdayMusic = document.getElementById('birthday-music');
    const balloonContainer = document.getElementById('balloon-container');

    // Music URLs (Public Domain/Free)
    const BDAY_MUSIC_URL = "https://raw.githubusercontent.com/Anand-Feynman/Birthday-Surprise/main/music.mp3";
    const POP_SOUND_URL = "https://www.soundjay.com/misc/sounds/balloon-pop-01.mp3";
    const MAGIC_SOUND_URL = "https://www.soundjay.com/misc/sounds/magic-chime-01.mp3";

    // Initialize Sparkles
    function createSparkles() {
        for (let i = 0; i < 100; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            const size = Math.random() * 3 + 1;
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;
            sparkle.style.left = `${Math.random() * 100}%`;
            sparkle.style.top = `${Math.random() * 100}%`;
            sparkle.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
            sparkleContainer.appendChild(sparkle);
        }
    }
    createSparkles();

    // Opening Button Click
    openSurpriseBtn.addEventListener('click', () => {
        openingScreen.classList.remove('active');
        mainContainer.classList.add('active');
        playAudio(MAGIC_SOUND_URL);
        startBalloons();
    });

    // Start Floating Balloons
    function startBalloons() {
        setInterval(() => {
            const balloon = document.createElement('div');
            balloon.className = 'balloon';
            const colors = ['#ff69b4', '#ffb6c1', '#a6c1ee', '#fbc2eb', '#ffd700', '#98fb98'];
            balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
            balloon.style.left = `${Math.random() * 100}%`;
            balloon.style.setProperty('--speed', `${Math.random() * 5 + 5}s`);
            balloon.style.setProperty('--drift', `${(Math.random() - 0.5) * 200}px`);
            
            balloon.addEventListener('click', () => {
                playAudio(POP_SOUND_URL);
                balloon.remove();
                createConfetti(balloon.offsetLeft, balloon.offsetTop);
            });

            balloonContainer.appendChild(balloon);
            setTimeout(() => balloon.remove(), 10000);
        }, 1500);
    }

    // Gift Box Interaction
    giftBox.addEventListener('click', () => {
        if (!giftBox.classList.contains('open')) {
            giftBox.classList.add('open');
            playAudio(MAGIC_SOUND_URL);
            
            // Wait for animation then change to cake
            setTimeout(() => {
                giftSection.classList.add('hidden');
                cakeSection.classList.remove('hidden');
                cakeSection.classList.add('animate-pop');
                
                // Start Music
                birthdayMusic.src = BDAY_MUSIC_URL;
                birthdayMusic.play().catch(e => console.log("Audio play blocked by browser. Interaction needed."));
            }, 1000);
        }
    });

    // Cut Cake Button
    cutCakeBtn.addEventListener('click', () => {
        cutCakeBtn.style.display = 'none';
        const cake = document.querySelector('.cake');
        cake.style.transform = 'scale(1.1) rotateY(180deg)';
        
        // Split animation (simulated)
        cake.classList.add('split');
        
        // Burst effects
        for(let i=0; i<50; i++) {
            createConfetti(window.innerWidth/2, window.innerHeight/2);
        }
        
        setTimeout(() => {
            cakeSection.classList.add('hidden');
            showMessage();
        }, 2000);
    });

    // Show Message Card
    function showMessage() {
        messageCard.classList.remove('hidden');
        messageCard.classList.add('animate-pop');
        
        const bdayText = "Dear Keerthana,\nMay your birthday be filled with happiness, laughter, and unforgettable moments.\nYou deserve all the joy in the world.\nHappy Birthday! 🎂❤️\n\n- from kavinkumar";
        typeWriter('birthday-text', bdayText, 50, () => {
            setTimeout(showFinalScreen, 3000);
        });
    }

    // Typing Effect
    function typeWriter(id, text, speed, callback) {
        let i = 0;
        const ele = document.getElementById(id);
        ele.innerHTML = "";
        function type() {
            if (i < text.length) {
                ele.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        }
        type();
    }

    // Final Celebration Screen
    function showFinalScreen() {
        messageCard.classList.add('hidden');
        finalScreen.classList.remove('hidden');
        finalScreen.classList.add('animate-pop');
        
        // Start perpetual celebration
        setInterval(createFireworks, 1000);
        setInterval(createHearts, 500);
    }

    // Helper: Create Confetti
    function createConfetti(x, y) {
        for (let i = 0; i < 10; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.left = `${x}px`;
            confetti.style.top = `${y}px`;
            confetti.style.width = '8px';
            confetti.style.height = '8px';
            confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
            confetti.style.borderRadius = '2px';
            confetti.style.zIndex = '100';
            document.body.appendChild(confetti);

            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 5 + 2;
            let vx = Math.cos(angle) * velocity;
            let vy = Math.sin(angle) * velocity;
            
            let posIdx = 0;
            const move = setInterval(() => {
                x += vx;
                y += vy;
                vy += 0.2; // gravity
                confetti.style.left = `${x}px`;
                confetti.style.top = `${y}px`;
                posIdx++;
                if (posIdx > 100) {
                    clearInterval(move);
                    confetti.remove();
                }
            }, 20);
        }
    }

    // Helper: Create Hearts
    function createHearts() {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.bottom = '20%';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3000);
    }

    // Helper: Create Fireworks
    function createFireworks() {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight / 2);
        const color = `hsl(${Math.random() * 360}, 100%, 50%)`;
        
        for (let i = 0; i < 30; i++) {
            const part = document.createElement('div');
            part.className = 'firework';
            part.style.left = `${x}px`;
            part.style.top = `${y}px`;
            part.style.background = color;
            part.style.boxShadow = `0 0 10px ${color}`;
            document.body.appendChild(part);

            const angle = Math.random() * Math.PI * 2;
            const force = Math.random() * 5 + 2;
            let fx = Math.cos(angle) * force;
            let fy = Math.sin(angle) * force;

            let life = 0;
            const move = setInterval(() => {
                const curLeft = parseFloat(part.style.left);
                const curTop = parseFloat(part.style.top);
                part.style.left = `${curLeft + fx}px`;
                part.style.top = `${curTop + fy}px`;
                fy += 0.05; // gravity
                life++;
                if (life > 50) {
                    clearInterval(move);
                    part.remove();
                }
            }, 30);
        }
    }

    // Helper: Play Audio Link
    function playAudio(url) {
        const audio = new Audio(url);
        audio.play().catch(e => console.log("Sound play blocked"));
    }
});
