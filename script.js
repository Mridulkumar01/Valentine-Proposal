document.addEventListener('DOMContentLoaded', function() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const celebration = document.getElementById('celebration');
    const celebrationText = document.getElementById('celebrationText');
    const bgHearts = document.getElementById('bgHearts');
    const celebrationAudio = document.getElementById('celebrationAudio');
    const sadAudio = document.getElementById('sadAudio');
    
    // Create background hearts with Yamini's name
    function createBackgroundHearts() {
        for (let i = 0; i < 40; i++) {
            const heart = document.createElement('div');
            heart.classList.add('bg-heart');
            heart.innerHTML = '<i class="fas fa-heart"></i>';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
            heart.style.animationDuration = (Math.random() * 10 + 5) + 's';
            heart.style.animationDelay = Math.random() * 5 + 's';
            heart.style.color = i % 3 === 0 ? '#ff0066' : (i % 2 === 0 ? '#ff4d8d' : '#ffafbd');
            bgHearts.appendChild(heart);
        }
    }
    
    // Add floating names
    function addFloatingNames() {
        setInterval(() => {
            if (Math.random() > 0.7) {
                const nameHeart = document.createElement('div');
                nameHeart.classList.add('bg-heart');
                nameHeart.innerHTML = 'Yamini (Baccha)';
                nameHeart.style.left = Math.random() * 100 + 'vw';
                nameHeart.style.top = '100vh';
                nameHeart.style.fontSize = '18px';
                nameHeart.style.fontWeight = 'bold';
                nameHeart.style.color = '#ff0066';
                nameHeart.style.zIndex = '2';
                nameHeart.style.fontFamily = "'Dancing Script', cursive";
                bgHearts.appendChild(nameHeart);
                
                // Remove after animation
                setTimeout(() => {
                    nameHeart.remove();
                }, 8000);
            }
        }, 3000);
    }
    
    // No button click - bounce away
    let bounceCount = 0;
    const noButtonMessages = [
        'No',
        'Are you sure, Yamini?',
        'Think about it!',
        'I\'ll be so sad!',
        'Please say YES!',
        'You know you want to!',
        'For me?',
        'Pretty please!',
        'My heart is breaking!',
        'Final chance!'
    ];
    
    noBtn.addEventListener('click', function() {
        // Add bounce animation
        this.classList.add('bounce');
        
        // Change text based on click count
        if (bounceCount < noButtonMessages.length) {
            const icon = bounceCount % 3 === 0 ? 'frown' : (bounceCount % 3 === 1 ? 'sad-cry' : 'sad-tear');
            this.innerHTML = `<i class="fas fa-${icon}"></i> ${noButtonMessages[bounceCount]}`;
        }
        
        // Move button on desktop after a few clicks
        bounceCount++;
        if (bounceCount > 2 && window.innerWidth > 768) {
            const maxX = window.innerWidth - this.offsetWidth - 100;
            const maxY = window.innerHeight - this.offsetHeight - 100;
            const randomX = Math.random() * maxX;
            const randomY = Math.random() * maxY;
            
            this.style.position = 'fixed';
            this.style.left = randomX + 'px';
            this.style.top = randomY + 'px';
            this.style.zIndex = '1000';
        }
        
        // Make button smaller and harder to click
        this.style.transform = `scale(${Math.max(0.7, 1 - bounceCount * 0.05)})`;
        
        // Remove bounce class after animation completes
        setTimeout(() => {
            this.classList.remove('bounce');
        }, 500);
        
        // Play sad sound
        playSound(sadAudio);
    });
    
    // Yes button click - celebration
    yesBtn.addEventListener('click', function() {
        // Show celebration overlay
        celebration.style.display = 'block';
        
        // Animate celebration text
        setTimeout(() => {
            celebrationText.style.transition = 'opacity 2s ease, transform 2s ease';
            celebrationText.style.opacity = '1';
            celebrationText.style.transform = 'translate(-50%, -50%) scale(1.1)';
        }, 500);
        
        // Create celebration effects
        createConfetti();
        createCelebrationHearts();
        
        // Change main container content
        updateContentAfterYes();
        
        // Add celebration music
        playSound(celebrationAudio);
        
        // Make hearts rain continuously
        setInterval(createCelebrationHearts, 1000);
        
        // Add floating names continuously
        setInterval(createFloatingNames, 1500);
    });
    
    // Create confetti effect
    function createConfetti() {
        const colors = ['#ff0066', '#ff4d8d', '#ffafbd', '#4CAF50', '#2196F3', '#FFC107'];
        
        for (let i = 0; i < 200; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.width = Math.random() * 15 + 5 + 'px';
            confetti.style.height = Math.random() * 15 + 5 + 'px';
            
            document.body.appendChild(confetti);
            
            // Animate confetti falling
            const animation = confetti.animate([
                { top: '-10px', opacity: 1, transform: 'rotate(0deg)' },
                { top: '100vh', opacity: 0.7, transform: 'rotate(' + (Math.random() * 360) + 'deg)' }
            ], {
                duration: Math.random() * 3000 + 2000,
                delay: Math.random() * 1000
            });
            
            // Remove after animation
            animation.onfinish = () => confetti.remove();
        }
    }
    
    // Create celebration hearts
    function createCelebrationHearts() {
        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('div');
            heart.classList.add('celebration-heart');
            heart.innerHTML = Math.random() > 0.7 ? 'Yamini' : '<i class="fas fa-heart"></i>';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.color = ['#ff0066', '#ff4d8d', '#ffafbd'][Math.floor(Math.random() * 3)];
            if (heart.innerHTML === 'Yamini') {
                heart.style.fontWeight = 'bold';
                heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
                heart.style.fontFamily = "'Dancing Script', cursive";
            }
            
            document.body.appendChild(heart);
            
            // Animate heart floating up
            const animation = heart.animate([
                { top: '100vh', opacity: 1, transform: 'scale(1)' },
                { top: '-50px', opacity: 0, transform: 'scale(1.5)' }
            ], {
                duration: Math.random() * 3000 + 2000,
                delay: Math.random() * 500
            });
            
            // Remove after animation
            animation.onfinish = () => heart.remove();
        }
    }
    
    // Create floating names
    function createFloatingNames() {
        const nameFloat = document.createElement('div');
        nameFloat.innerHTML = 'Yamini (Baccha) ❤️';
        nameFloat.style.position = 'fixed';
        nameFloat.style.left = Math.random() * 100 + 'vw';
        nameFloat.style.top = '100vh';
        nameFloat.style.fontSize = Math.random() * 30 + 20 + 'px';
        nameFloat.style.color = '#ff0066';
        nameFloat.style.fontWeight = 'bold';
        nameFloat.style.zIndex = '999';
        nameFloat.style.opacity = '0.8';
        nameFloat.style.fontFamily = "'Dancing Script', cursive";
        document.body.appendChild(nameFloat);
        
        // Animate floating up
        nameFloat.animate([
            { top: '100vh', opacity: 0.8 },
            { top: '-100px', opacity: 0 }
        ], {
            duration: Math.random() * 4000 + 3000,
            easing: 'ease-out'
        });
        
        // Remove after animation
        setTimeout(() => nameFloat.remove(), 5000);
    }
    
    // Update content after YES - REMOVED DATE PLAN SECTION
    function updateContentAfterYes() {
        const container = document.querySelector('.container');
        container.innerHTML = `
            <h1>Thank You, <span class="name-highlight">Yamini (Baccha)</span>! <i class="fas fa-heart" style="color: #ff4d8d;"></i></h1>
            <div class="heart-icon">
                <i class="fas fa-heart"></i>
            </div>
            
            <div class="photo-frame" style="animation: none; transform: scale(1.2); border-color: #4CAF50;">
                <div class="photo-placeholder">
                    <i class="fas fa-kiss-wink-heart"></i>
                </div>
            </div>
            
            <div class="personal-message">
                <p class="message" style="font-weight: bold; font-size: clamp(1.3rem, 3.5vw, 1.8rem);">
                    You've just made this the best Valentine's Day ever!
                </p>
            </div>
            
            <p class="message">
                I promise to make this day special and unforgettable, my beautiful <span class="name-highlight">Yamini (Baccha)</span>. 
                Get ready for the most romantic Valentine's Day you've ever had!
            </p>
            
            <div class="love-note">
                <p style="font-size: 1.1rem; font-weight: bold;">My heart is overflowing with happiness right now!</p>
                <p style="margin-top: 10px;">Thank you for saying YES, my love! 💖</p>
            </div>
            
            <p class="footer-note">
                * I love you more than words can express, <span class="name-highlight">Yamini (Baccha)</span> <i class="fas fa-heart" style="color: #ff4d8d;"></i>
            </p>
        `;
    }
    
    // Play sound function
    function playSound(audioElement) {
        try {
            audioElement.currentTime = 0;
            audioElement.play().catch(e => console.log("Audio play failed:", e));
        } catch (e) {
            console.log("Audio error:", e);
        }
    }
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
            noBtn.style.position = 'relative';
            noBtn.style.left = '0';
            noBtn.style.top = '0';
            noBtn.style.zIndex = '1';
        }
    });
    
    // Initialize the page
    function init() {
        createBackgroundHearts();
        addFloatingNames();
    }
    
    // Start everything
    init();
});