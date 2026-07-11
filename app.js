/* ==========================================
   PORTFOLIO JS FUNCTIONALITY
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. DARK / LIGHT THEME TOGGLE --- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check saved theme in localStorage or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        showToast(newTheme === 'dark' ? 'Mode Gelap diaktifkan' : 'Mode Terang diaktifkan');
    });


    /* --- 2. MOBILE MENU DRAWER --- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const mobileMenuIcon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        
        // Toggle Icon between Bars and Times (X)
        if (navMenu.classList.contains('open')) {
            mobileMenuIcon.className = 'fa-solid fa-xmark';
        } else {
            mobileMenuIcon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when clicking any link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileMenuIcon.className = 'fa-solid fa-bars';
        });
    });


    /* --- 3. DYNAMIC TYPING EFFECT --- */
    const typingText = document.getElementById('typing-text');
    const words = ["An Information Systems Student", "A Tech Developer", "A System Analyst"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting speed
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    if (typingText) {
        typeEffect();
    }


    /* --- 4. SCROLL REVEAL & NAVIGATION HIGHLIGHT --- */
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    const sections = document.querySelectorAll('section');

    const scrollObserverOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Once it has revealed, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, scrollObserverOptions);

    scrollRevealElements.forEach(element => {
        revealOnScroll.observe(element);
    });

    // Active Nav Link highlight on Scroll
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Active Nav Link highlight on Scroll
        let currentSectionId = 'home';
        const scrollPosition = window.scrollY + 120; // offset navbar height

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

        // Scroll Progress Bar Update
        const scrollPx = document.documentElement.scrollTop;
        const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = winHeightPx > 0 ? (scrollPx / winHeightPx) * 100 : 0;
        if (scrollProgress) {
            scrollProgress.style.width = scrolled + '%';
        }

        // Back to Top Button visibility
        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    /* --- 5. PROJECTS FILTER SYSTEM --- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from other buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger simple entrance animation
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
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

            // 1. Validate Name
            if (nameInput.value.trim() === '') {
                showInputError(nameInput);
                isValid = false;
            } else {
                clearInputError(nameInput);
            }

            // 2. Validate Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                showInputError(emailInput);
                isValid = false;
            } else {
                clearInputError(emailInput);
            }

            // 3. Validate Message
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
                submitBtn.innerHTML = 'Mengirim... <i class="fa-solid fa-spinner fa-spin"></i>';

                // AJAX submission to FormSubmit API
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
                        document.querySelectorAll('.form-group').forEach(grp => {
                            grp.classList.remove('invalid');
                        });
                    } else {
                        showToast('Gagal mengirim pesan. Silakan coba lagi.');
                    }
                })
                .catch(error => {
                    showToast('Terjadi kesalahan koneksi. Silakan coba lagi.');
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                });
            }
        });

        // Add real-time input change listeners to remove error markers
        document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== '') {
                    clearInputError(input);
                }
            });
        });
    }

    function showInputError(inputElement) {
        const group = inputElement.parentElement;
        group.classList.add('invalid');
    }

    function clearInputError(inputElement) {
        const group = inputElement.parentElement;
        group.classList.remove('invalid');
    }


    /* --- 7. TOAST NOTIFICATION UTILITY --- */
    const toastContainer = document.getElementById('toast-container');

    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast toast-success';
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
        
        toastContainer.appendChild(toast);

        // Animate slide-in
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            // Remove from DOM after transition completes
            setTimeout(() => {
                toast.remove();
            }, 400);
        }, 3000);
    }


    /* --- 8. PROJECT MODAL SYSTEM --- */
    const modal = document.getElementById('project-modal');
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

    // Open Modal
    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent opening if clicking nested links inside cards (if any)
            if (e.target.closest('a')) return;

            const title = card.getAttribute('data-title');
            const cat = card.getAttribute('data-cat');
            const img = card.getAttribute('data-img');
            const desc = card.getAttribute('data-desc');
            const challenge = card.getAttribute('data-challenge');
            const solution = card.getAttribute('data-solution');
            const features = card.getAttribute('data-features').split(',');
            const tags = card.getAttribute('data-tags').split(',');
            const github = card.getAttribute('data-github');
            const demo = card.getAttribute('data-demo');

            // Populate Modal Content
            modalTitle.textContent = title;
            modalCategory.textContent = cat;
            modalImg.src = img;
            modalImg.alt = title;
            modalDesc.textContent = desc;
            modalChallenge.textContent = challenge;
            modalSolution.textContent = solution;

            // Render Tags
            modalTags.innerHTML = '';
            tags.forEach(tag => {
                const tagSpan = document.createElement('span');
                tagSpan.textContent = tag.trim();
                modalTags.appendChild(tagSpan);
            });

            // Render Features
            modalFeatures.innerHTML = '';
            features.forEach(feat => {
                const featLi = document.createElement('li');
                featLi.textContent = feat.trim();
                modalFeatures.appendChild(featLi);
            });

            // Render Action Buttons
            modalButtons.innerHTML = '';
            
            // GitHub Button
            if (github && github !== 'none') {
                const githubBtn = document.createElement('a');
                githubBtn.href = github;
                githubBtn.target = '_blank';
                githubBtn.className = 'btn btn-secondary';
                githubBtn.innerHTML = '<i class="fa-brands fa-github"></i> Repository';
                modalButtons.appendChild(githubBtn);
            }

            // Demo Button
            if (demo === 'restricted') {
                const lockBtn = document.createElement('button');
                lockBtn.className = 'btn btn-primary restricted-demo-btn';
                lockBtn.innerHTML = '<i class="fa-solid fa-lock"></i> Akses Terbatas';
                lockBtn.addEventListener('click', () => {
                    showToast('Aplikasi ini berisi data keuangan konfidensial UMKM Bakti BCA. Akses publik dibatasi.');
                });
                modalButtons.appendChild(lockBtn);
            } else if (demo && demo !== 'none' && demo !== 'restricted') {
                const demoBtn = document.createElement('a');
                demoBtn.href = demo;
                demoBtn.target = '_blank';
                demoBtn.className = 'btn btn-primary';
                demoBtn.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo';
                modalButtons.appendChild(demoBtn);
            }

            // Show Modal
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Modal Function
    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    // Close on ESC key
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
            
            // Toggle accordion behavior: close others
            timelineItems.forEach(other => other.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* --- 10. STATS COUNTER COUNT-UP ANIMATION --- */
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statsSection && statNumbers.length > 0) {
        const countUp = (element) => {
            const target = parseInt(element.getAttribute('data-target'), 10);
            const duration = 1200; // milliseconds
            const startTime = performance.now();
            
            const updateCount = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                
                const currentValue = Math.floor(easeProgress * target);
                element.textContent = currentValue;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    element.textContent = target;
                }
            };
            
            requestAnimationFrame(updateCount);
        };
        
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(num => countUp(num));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        statsObserver.observe(statsSection);
    }
});

// Injection of dynamic keyframe animations to CSS for projects filter fading
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: scale(0.95) translateY(10px);
    }
    to {
        opacity: 1;
        transform: scale(1) translateY(0);
    }
}
`;
document.head.appendChild(style);
