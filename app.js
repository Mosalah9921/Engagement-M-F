/* ==========================================================================
   JavaScript: Mahmoud & Fatma Engagement Invitation
   Interactivity, countdown logic, audio syncing, and RSVP form management.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const bgMusic = document.getElementById('bg-music');
    const envelopeOverlay = document.getElementById('envelope-overlay');
    const envelope = document.getElementById('envelope');
    const openEnvelopeBtn = document.getElementById('open-envelope-btn');
    const mainContent = document.getElementById('main-content');
    const audioWidget = document.getElementById('audio-widget');
    
    // Audio toggles
    const audioToggleBtn = document.getElementById('audio-toggle-btn');
    const cardMusicBtn = document.getElementById('card-music-btn');
    const cardMusicBtnText = document.getElementById('card-music-btn-text');
    const playIcons = document.querySelectorAll('.play-icon');
    const pauseIcons = document.querySelectorAll('.pause-icon');

    // RSVP form elements (Removed for Shabka Invitation layout)
    /*
    const rsvpForm = document.getElementById('wedding-rsvp-form');
    const rsvpSubmitBtn = document.getElementById('rsvp-submit-btn');
    const rsvpSpinner = document.getElementById('rsvp-spinner');
    const rsvpSuccess = document.getElementById('rsvp-success');
    const successMsg = document.getElementById('success-msg');
    const resetRsvpBtn = document.getElementById('reset-rsvp-btn');
    const kidsSection = document.getElementById('kids-section');
    const attendanceRadios = document.querySelectorAll('input[name="attendance"]');
    */

    // Countdown elements
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl = document.getElementById('minutes');
    const secsEl = document.getElementById('seconds');

    // --- 1. Interactive Opening Envelope ---
    openEnvelopeBtn.addEventListener('click', () => {
        // Trigger envelope animations
        envelope.classList.add('open');

        // Play music (user interaction enables audio context)
        playAudio();

        // Wait for animations (flap unfolds + card slides out)
        setTimeout(() => {
            envelopeOverlay.classList.add('hide-envelope');
            mainContent.classList.add('reveal-content');
            audioWidget.classList.add('show-widget');
            
            // Scroll to the hero invitation top smoothly
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }, 800); // 0.8s matches faster envelope animation
    });

    // --- 2. Interactive Audio Player (Synced Widget + Card button) ---
    let isPlaying = false;

    function playAudio() {
        bgMusic.play()
            .then(() => {
                isPlaying = true;
                updateAudioUI(true);
            })
            .catch(error => {
                console.log('Audio autoplay prevented or error occurred:', error);
            });
    }

    function pauseAudio() {
        bgMusic.pause();
        isPlaying = false;
        updateAudioUI(false);
    }

    function toggleAudio() {
        if (isPlaying) {
            pauseAudio();
        } else {
            playAudio();
        }
    }

    function updateAudioUI(playing) {
        if (playing) {
            audioToggleBtn.classList.add('playing');
            cardMusicBtnText.textContent = "PAUSE THE SONG";
            
            playIcons.forEach(icon => icon.classList.add('hidden'));
            pauseIcons.forEach(icon => icon.classList.remove('hidden'));
        } else {
            audioToggleBtn.classList.remove('playing');
            cardMusicBtnText.textContent = "LISTEN TO OUR SONG";
            
            playIcons.forEach(icon => icon.classList.remove('hidden'));
            pauseIcons.forEach(icon => icon.classList.add('hidden'));
        }
    }

    // Attach events to audio players
    audioToggleBtn.addEventListener('click', toggleAudio);
    cardMusicBtn.addEventListener('click', toggleAudio);

    // --- 3. Live Countdown Timer ---
    // Engagement Date: August 14, 2026 at 8:00 PM (20:00:00) - Note: Month index 7 is August
    const weddingDate = new Date(2026, 7, 14, 20, 0, 0).getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const difference = weddingDate - now;

        if (difference <= 0) {
            // Event has started or passed
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minsEl.textContent = '00';
            secsEl.textContent = '00';
            clearInterval(countdownInterval);
            document.querySelector('#countdown-sec .section-title').textContent = "TODAY IS THE SPECIAL DAY!";
            return;
        }

        // Time calculations
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Render to DOM (with leading zeros)
        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minsEl.textContent = String(minutes).padStart(2, '0');
        secsEl.textContent = String(seconds).padStart(2, '0');
    }

    // Run immediately and then every second
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);

    // --- 5. 3D Tilt Effect on Invitation Card ---
    const tiltCard = document.getElementById('tilt-card');
    if (tiltCard) {
        tiltCard.addEventListener('mousemove', (e) => {
            const cardRect = tiltCard.getBoundingClientRect();
            const cardWidth = cardRect.width;
            const cardHeight = cardRect.height;
            
            // Mouse position relative to the card center (from -0.5 to 0.5)
            const mouseX = (e.clientX - cardRect.left) / cardWidth - 0.5;
            const mouseY = (e.clientY - cardRect.top) / cardHeight - 0.5;
            
            // Calculate tilt angle (max 15 degrees)
            const tiltX = (mouseY * -15).toFixed(2);
            const tiltY = (mouseX * 15).toFixed(2);
            
            // Apply 3D transform
            tiltCard.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
            tiltCard.style.boxShadow = `0 15px 35px rgba(43, 29, 22, 0.25)`;
        });
        
        tiltCard.addEventListener('mouseleave', () => {
            // Reset transforms with transition
            tiltCard.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
            tiltCard.style.boxShadow = `var(--shadow-heavy)`;
        });
    }

    // --- 6. WhatsApp Share Functionality ---
    const whatsappShareBtn = document.getElementById('whatsapp-share-btn');
    if (whatsappShareBtn) {
        whatsappShareBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const siteUrl = window.location.href;
            const shareText = `يسعدنا دعوتكم لحضور حفل خطوبة محمود وفاطمة 💍❤️ تفاصيل الدعوة الكاملة تجدونها هنا في الرابط:\n${siteUrl}`;
            const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    // --- 7. Lightbox Zoom Modal for Invitation Image ---
    const imageModal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.querySelector('.modal-close');

    if (tiltCard && imageModal && modalImg) {
        tiltCard.style.cursor = 'pointer';
        tiltCard.addEventListener('click', () => {
            const img = tiltCard.querySelector('.shabka-invitation-img');
            if (img) {
                modalImg.src = img.src;
                imageModal.style.display = 'flex';
                // Force layout reflow to allow transition
                void imageModal.offsetWidth;
                imageModal.classList.add('show');
                document.body.style.overflow = 'hidden'; // Disable scroll on body
            }
        });

        const closeModal = () => {
            imageModal.classList.remove('show');
            document.body.style.overflow = ''; // Restore scroll
            setTimeout(() => {
                imageModal.style.display = 'none';
            }, 300);
        };

        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }

        imageModal.addEventListener('click', (e) => {
            if (e.target === imageModal || e.target.classList.contains('modal-content-wrapper')) {
                closeModal();
            }
        });
    }

    // --- Fix OG Image URL to Absolute (for WhatsApp preview) ---
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
        const imgSrc = ogImage.getAttribute('content');
        if (imgSrc && !imgSrc.startsWith('http')) {
            ogImage.setAttribute('content', window.location.origin + '/' + imgSrc);
        }
    }

    // --- 4. Interactive RSVP Form (Removed since RSVP section was replaced by Shabka Card) ---
    /*
    attendanceRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'decline') {
                kidsSection.style.opacity = '0.3';
                kidsSection.style.pointerEvents = 'none';
                document.querySelector('input[name="kids"][value="no"]').checked = true;
            } else {
                kidsSection.style.opacity = '1';
                kidsSection.style.pointerEvents = 'auto';
            }
    });

    // --- PWA: Register Service Worker ---
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .catch(() => {});
    }

});
    const savedRSVP = localStorage.getItem('wedding_rsvp_response');
    if (savedRSVP) {
        const rsvpData = JSON.parse(savedRSVP);
        showSuccessState(rsvpData.name, rsvpData.attendance);
    }

    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        rsvpSubmitBtn.disabled = true;
        rsvpSpinner.classList.remove('hidden');
        const guestName = document.getElementById('guest-name').value.trim();
        const attendance = document.querySelector('input[name="attendance"]:checked').value;
        const kids = document.querySelector('input[name="kids"]:checked').value;
        const wishes = document.getElementById('wishes').value.trim();

        const rsvpResponse = {
            name: guestName,
            attendance: attendance,
            kids: kids,
            wishes: wishes,
            timestamp: new Date().toISOString()
        };

        setTimeout(() => {
            localStorage.setItem('wedding_rsvp_response', JSON.stringify(rsvpResponse));
            rsvpSpinner.classList.add('hidden');
            showSuccessState(guestName, attendance);
        }, 1200);
    });

    resetRsvpBtn.addEventListener('click', () => {
        localStorage.removeItem('wedding_rsvp_response');
        rsvpSuccess.classList.add('hidden');
        rsvpForm.classList.remove('hidden');
        rsvpSubmitBtn.disabled = false;
        rsvpForm.reset();
        kidsSection.style.opacity = '1';
        kidsSection.style.pointerEvents = 'auto';
    });

    function showSuccessState(name, attendance) {
        rsvpForm.classList.add('hidden');
        rsvpSuccess.classList.remove('hidden');
        if (attendance === 'accept') {
            successMsg.innerHTML = `Thank you, <strong>${name}</strong>!<br>Your response has been saved. We are absolutely thrilled to celebrate this special day with you!`;
        } else {
            successMsg.innerHTML = `Thank you, <strong>${name}</strong>!<br>Your response has been saved. We will miss you, but we appreciate you letting us know.`;
        }
    }
    */
    
    // --- Scroll-Triggered Animations ---
    const animateElements = document.querySelectorAll('[data-animate]');
    if (animateElements.length) {
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
        animateElements.forEach(el => scrollObserver.observe(el));
    }

});
