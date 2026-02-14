// 1. REVEAL MESSAGE FUNCTION (Global Scope for HTML onclick access)
function revealMessage(id, btnElement) {
    const msg = document.getElementById(id);
    const isOpen = msg.classList.contains('show');

    // Close all others
    document.querySelectorAll('.hidden-message').forEach(el => el.classList.remove('show'));
    document.querySelectorAll('.glow-btn').forEach(el => el.style.background = 'white');
    document.querySelectorAll('.glow-btn').forEach(el => el.style.color = '#C9184A');

    if (!isOpen) {
        msg.classList.add('show');
        btnElement.style.background = '#C9184A';
        btnElement.style.color = 'white';
    }
}

document.addEventListener('DOMContentLoaded', () => {

    // 2. SCROLL OBSERVER (Handles Fade-in Animations)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    // Observe all hidden elements
    document.querySelectorAll('.hidden, .power-section, .climax-section, .interactive-section, .footer').forEach(el => {
        observer.observe(el);
    });


    // 3. VALENTINE CLIMAX LOGIC
    const valBtn = document.getElementById('valentine-btn');
    const reveal = document.getElementById('valentine-reveal');

    if (valBtn) {
        valBtn.addEventListener('click', () => {
            // Animate Button Out
            valBtn.style.transform = "scale(0)";
            valBtn.style.opacity = "0";

            // Show message after delay
            setTimeout(() => {
                reveal.classList.add('revealed');
                // Scroll to message
                reveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);

            // Trigger Petal Storm (Gentle start)
            // createPetalStorm(); // Wait for YES to do the big storm
        });
    }

    // 4. PLAYFUL YES/NO LOGIC
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const celebration = document.getElementById('celebration');

    if (yesBtn && noBtn) {
        // "YES" CLICK
        yesBtn.addEventListener('click', () => {
            celebration.classList.add('show');
            createPetalStorm(); // BIG STORM NOW

            // Hide buttons nicely
            yesBtn.style.display = 'none';
            noBtn.style.display = 'none';
        });

        // "NO" MOUSE OVER (Runaway)
        noBtn.addEventListener('mouseover', moveButton);
        noBtn.addEventListener('touchstart', moveButton); // Mobile support
    }

    function moveButton() {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

        noBtn.style.position = 'fixed'; // Make it break out of layout
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    }

    function createPetalStorm() {
        // Create a petal every 100ms
        setInterval(createPetal, 100);
    }

    function createPetal() {
        const petal = document.createElement('div');
        petal.classList.add('petal');

        // Random horizontal start position
        petal.style.left = Math.random() * 100 + 'vw';

        // Random Size
        const size = Math.random() * 10 + 10; // 10px to 20px
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;

        // Random animation duration
        const duration = Math.random() * 3 + 4; // 4s to 7s
        petal.style.animationDuration = `${duration}s`;

        // Random Color (Red/Pink/White)
        const colors = ['#C9184A', '#FF4D6D', '#FFF0F5', '#FFB703'];
        petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        document.body.appendChild(petal);

        // Remove after animation ends
        setTimeout(() => petal.remove(), duration * 1000);
    }
});
