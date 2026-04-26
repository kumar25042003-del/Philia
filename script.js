document.addEventListener("DOMContentLoaded", () => {

    // --- 1. PAGE TRANSITION (FADE IN) ---
    document.body.classList.add('fade-in-page');

    // Handle Page Transition (Fade out)
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function (e) {
            if (this.hostname === window.location.hostname && !this.hash && this.getAttribute('target') !== '_blank') {
                e.preventDefault();
                let targetURL = this.href;
                document.body.classList.add('fade-out-page');
                setTimeout(() => {
                    window.location.href = targetURL;
                }, 500);
            }
        });
    });

    // --- 2. SCROLL PROGRESS INDICATOR ---
    const scrollProgress = document.getElementById('scroll-progress');
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const totalHeight = document.body.scrollHeight - window.innerHeight;
            const progressHeight = (window.pageYOffset / totalHeight) * 100;
            scrollProgress.style.width = progressHeight + "%";
        });
    }

    // --- 3. TYPING EFFECT (HERO SECTION ONLY) ---
    const typeTarget = document.getElementById("hero-typewriter");
    if (typeTarget) {
        const texts = [
            "Some people don’t try to be special…",
            "but still become unforgettable."
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentText = texts[textIndex];

            if (isDeleting) {
                typeTarget.innerHTML = currentText.substring(0, charIndex - 1) + '<span class="typing-cursor">|</span>';
                charIndex--;
            } else {
                typeTarget.innerHTML = currentText.substring(0, charIndex + 1) + '<span class="typing-cursor">|</span>';
                charIndex++;
            }

            let typeSpeed = isDeleting ? 25 : 60;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 1500;
                if (textIndex === 0) { isDeleting = true; }
                else { typeTarget.innerHTML = currentText; return; }
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex++;
                typeSpeed = 500;
            }

            setTimeout(typeEffect, typeSpeed);
        }
        setTimeout(typeEffect, 800);
    }

    // --- 4. ANIMATION SYSTEM (INTERSECTION OBSERVER) ---
    const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

    // Normal Fade-In
    const fadeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.add('show'); }
        });
    }, observerOptions);
    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

    // Stagger Sequence for Text
    const staggerObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const words = entry.target.querySelectorAll('.word-stagger');
                words.forEach((word, index) => {
                    setTimeout(() => { word.classList.add('show-stagger'); }, index * 400);
                });
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.stagger-text').forEach(el => staggerObserver.observe(el));

    // Timeline Sequence
    const timelineObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.timeline-anim');
                items.forEach((item, index) => {
                    setTimeout(() => { item.classList.add('show'); }, index * 300);
                });
            }
        });
    }, { threshold: 0.3 });
    const tlContainer = document.querySelector('.timeline-container');
    if (tlContainer) timelineObserver.observe(tlContainer);


    // --- 5. UI MODAL SYSTEM ---
    const customModal = document.getElementById('ui-modal');
    const modalText = document.getElementById('modal-text');

    window.openCustomModal = function (text) {
        if (modalText) modalText.innerHTML = text;
        if (customModal) customModal.classList.remove('hidden');
    }

    window.closeCustomModal = function () {
        if (customModal) customModal.classList.add('hidden');
    }

    if (customModal) {
        customModal.addEventListener('click', (e) => {
            if (e.target === customModal) closeCustomModal();
        });
    }

    // --- 6. IMAGE MODAL SYSTEM ---
    const imgModal = document.getElementById('img-modal');
    const fullImg = document.getElementById('full-img');

    window.openModalImg = function (src) {
        if (fullImg) fullImg.src = src;
        if (imgModal) imgModal.classList.remove('hidden');
    }
    window.closeImgModal = function () {
        if (imgModal) imgModal.classList.add('hidden');
    }

    // Global ESC key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") {
            closeCustomModal();
            closeImgModal();
        }
    });

    // --- 7. MUSIC SYSTEM (FLOAT BUTTON) ---
    const floatMusicBtn = document.getElementById('floating-music-btn');
    const audio = document.getElementById('bg-music');
    // Global Music State Management using localStorage

    if (floatMusicBtn && audio) {
        audio.volume = 0;
        let isPlaying = localStorage.getItem('musicPlaying') === 'true';

        if (isPlaying) {
            audio.play().catch(e => console.log(e));
            audio.volume = 0.4;
            floatMusicBtn.innerHTML = "⏸";
        }

        function fadeAudio(direction) {
            let step = 0.05;
            let fadeInterval = setInterval(() => {
                if (direction === 'in') {
                    if (audio.volume < 0.4) { audio.volume += step; }
                    else { clearInterval(fadeInterval); }
                } else {
                    if (audio.volume > 0.05) { audio.volume -= step; }
                    else { clearInterval(fadeInterval); audio.pause(); }
                }
            }, 100);
        }

        floatMusicBtn.addEventListener('click', () => {
            if (!isPlaying) {
                audio.play().catch(e => console.log(e));
                fadeAudio('in');
                floatMusicBtn.innerHTML = "⏸";
                localStorage.setItem('musicPlaying', 'true');
            } else {
                fadeAudio('out');
                floatMusicBtn.innerHTML = "🎵";
                localStorage.setItem('musicPlaying', 'false');
            }
            isPlaying = !isPlaying;
        });
    }
});