/* ==========================================
   PORTFOLIO JS FUNCTIONALITY (SWISS GRID)
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. MOBILE MENU DRAWER --- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileToggle.textContent = isOpen ? 'CLOSE' : 'MENU';
        });

        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.textContent = 'MENU';
            });
        });
    }

    /* --- 2. DYNAMIC TYPING EFFECT --- */
    const typingText = document.getElementById('typing-text');
    const words = ["An Information Systems Student", "A Tech Developer", "A System Analyst"];
    let wordIndex = 0;
    let charIndex = words[0].length;
    let isDeleting = true;
    let typingSpeed = 1600;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 90;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1600;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 400;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    if (typingText) {
        setTimeout(typeEffect, 1600);
    }

    /* --- 3. SCROLL PROGRESS, ACTIVE NAV & BACK TO TOP --- */
    const sections = document.querySelectorAll('main > section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        let currentSectionId = 'home';
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });

        const scrollPx = document.documentElement.scrollTop;
        const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = winHeightPx > 0 ? (scrollPx / winHeightPx) * 100 : 0;
        if (scrollProgress) {
            scrollProgress.style.width = scrolled + '%';
        }

        if (backToTopBtn) {
            backToTopBtn.classList.toggle('show', window.scrollY > 400);
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* --- 4. PROJECTS ARCHIVE FILTER SYSTEM --- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectRows = document.querySelectorAll('.project-row');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectRows.forEach(row => {
                const category = row.getAttribute('data-category');
                row.style.display = (filterValue === 'all' || category === filterValue) ? '' : 'none';
            });
        });
    });

    /* --- 5. RESTRICTED INLINE BUTTON --- */
    document.querySelectorAll('.restricted-inline-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            showToast('Aplikasi ini berisi data keuangan konfidensial UMKM Bakti BCA. Akses publik dibatasi.');
        });
    });

    /* --- 6. CONTACT FORM & VALIDATION --- */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            if (nameInput.value.trim() === '') {
                showInputError(nameInput);
                isValid = false;
            } else {
                clearInputError(nameInput);
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                showInputError(emailInput);
                isValid = false;
            } else {
                clearInputError(emailInput);
            }

            if (messageInput.value.trim() === '') {
                showInputError(messageInput);
                isValid = false;
            } else {
                clearInputError(messageInput);
            }

            if (isValid) {
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalText = submitBtn.innerHTML;

                submitBtn.disabled = true;
                submitBtn.textContent = 'Mengirim...';

                fetch("https://formsubmit.co/ajax/zakialfurqani55@gmail.com", {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        Nama: nameInput.value,
                        Email: emailInput.value,
                        Pesan: messageInput.value
                    })
                })
                    .then(response => response.json())
                    .then(data => {
                        if (data.success === "true" || data.success === true) {
                            showToast('Pesan berhasil terkirim! Terima kasih.');
                            contactForm.reset();
                            document.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('invalid'));
                        } else {
                            showToast('Gagal mengirim pesan. Silakan coba lagi.');
                        }
                    })
                    .catch(() => {
                        showToast('Terjadi kesalahan koneksi. Silakan coba lagi.');
                    })
                    .finally(() => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                    });
            }
        });

        document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== '') {
                    clearInputError(input);
                }
            });
        });
    }

    function showInputError(inputElement) {
        inputElement.parentElement.classList.add('invalid');
    }

    function clearInputError(inputElement) {
        inputElement.parentElement.classList.remove('invalid');
    }

    /* --- 7. TOAST NOTIFICATION UTILITY --- */
    const toastContainer = document.getElementById('toast-container');

    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;

        toastContainer.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 200);
        }, 3200);
    }

    /* --- 8. PROJECT MODAL SYSTEM --- */
    const modal = document.getElementById('project-modal');
    const modalImageSec = document.getElementById('modal-image-sec');
    const modalImg = document.getElementById('modal-img');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalTags = document.getElementById('modal-tags');
    const modalDesc = document.getElementById('modal-desc');
    const modalChallenge = document.getElementById('modal-challenge');
    const modalSolution = document.getElementById('modal-solution');
    const modalFeatures = document.getElementById('modal-features');
    const modalButtons = document.getElementById('modal-buttons');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');

    projectRows.forEach(row => {
        row.addEventListener('click', (e) => {
            if (e.target.closest('a') || e.target.closest('button')) return;

            const title = row.getAttribute('data-title');
            const cat = row.getAttribute('data-cat');
            const img = row.getAttribute('data-img');
            const desc = row.getAttribute('data-desc');
            const challenge = row.getAttribute('data-challenge');
            const solution = row.getAttribute('data-solution');
            const features = row.getAttribute('data-features').split(',');
            const tags = row.getAttribute('data-tags').split(',');
            const github = row.getAttribute('data-github');
            const demo = row.getAttribute('data-demo');

            modalTitle.textContent = title;
            modalCategory.textContent = cat;
            modalDesc.textContent = desc;
            modalChallenge.textContent = challenge;
            modalSolution.textContent = solution;

            if (img && img.trim() !== '') {
                modalImg.src = img;
                modalImg.alt = title;
                modalImageSec.classList.remove('hidden');
            } else {
                modalImg.src = '';
                modalImg.alt = '';
                modalImageSec.classList.add('hidden');
            }

            modalTags.innerHTML = '';
            tags.forEach(tag => {
                const tagSpan = document.createElement('span');
                tagSpan.textContent = tag.trim();
                modalTags.appendChild(tagSpan);
            });

            modalFeatures.innerHTML = '';
            features.forEach(feat => {
                const featLi = document.createElement('li');
                featLi.textContent = feat.trim();
                modalFeatures.appendChild(featLi);
            });

            modalButtons.innerHTML = '';

            if (github && github !== 'none') {
                const githubBtn = document.createElement('a');
                githubBtn.href = github;
                githubBtn.target = '_blank';
                githubBtn.rel = 'noopener';
                githubBtn.className = 'btn btn-secondary';
                githubBtn.textContent = 'Repository ↗';
                modalButtons.appendChild(githubBtn);
            }

            if (demo === 'restricted') {
                const lockBtn = document.createElement('button');
                lockBtn.type = 'button';
                lockBtn.className = 'btn btn-primary';
                lockBtn.textContent = 'Akses Terbatas';
                lockBtn.addEventListener('click', () => {
                    showToast('Aplikasi ini berisi data keuangan konfidensial UMKM Bakti BCA. Akses publik dibatasi.');
                });
                modalButtons.appendChild(lockBtn);
            } else if (demo && demo !== 'none') {
                const demoBtn = document.createElement('a');
                demoBtn.href = demo;
                demoBtn.target = '_blank';
                demoBtn.rel = 'noopener';
                demoBtn.className = 'btn btn-primary';
                demoBtn.textContent = 'Live Demo ↗';
                modalButtons.appendChild(demoBtn);
            }

            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });

    /* --- 9. COLLAPSIBLE TIMELINE ACCORDION --- */
    const timelineItems = document.querySelectorAll('.collapsible-timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            const isActive = item.classList.contains('active');

            timelineItems.forEach(other => {
                other.classList.remove('active');
                const ind = other.querySelector('.toggle-indicator');
                if (ind) ind.textContent = '[+]';
            });

            if (!isActive) {
                item.classList.add('active');
                const ind = item.querySelector('.toggle-indicator');
                if (ind) ind.textContent = '[−]';
            }
        });
    });
});
