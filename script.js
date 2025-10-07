
        // Dark Mode Toggle
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;

        themeToggle.addEventListener('click', function() {
            body.classList.toggle('dark-mode');
            
            if (body.classList.contains('dark-mode')) {
                themeToggle.textContent = '☀️ Light Mode';
                localStorage.setItem('theme', 'dark');
            } else {
                themeToggle.textContent = '🌙 Dark Mode';
                localStorage.setItem('theme', 'light');
            }
        });

        // Load saved theme
        window.addEventListener('DOMContentLoaded', function() {
            const savedTheme = localStorage.getItem('theme');
            
            if (savedTheme === 'dark') {
                body.classList.add('dark-mode');
                themeToggle.textContent = '☀️ Light Mode';
            }
        });

        // Carousel Functionality
        let currentIndex = 0;
        const carousel = document.getElementById('projectsCarousel');
        const cards = carousel.querySelectorAll('.project-card');
        const totalCards = cards.length;
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const indicatorsContainer = document.getElementById('indicators');

        // Calculate how many cards fit on screen
        function getCardsPerView() {
            const viewportWidth = window.innerWidth;
            if (viewportWidth < 768) return 1;
            if (viewportWidth < 1200) return 2;
            return 3;
        }

        let cardsPerView = getCardsPerView();
        let maxIndex = Math.max(0, totalCards - cardsPerView);

        // Create indicators
        function createIndicators() {
            indicatorsContainer.innerHTML = '';
            for (let i = 0; i <= maxIndex; i++) {
                const indicator = document.createElement('div');
                indicator.className = 'indicator';
                if (i === 0) indicator.classList.add('active');
                indicator.addEventListener('click', function() {
                    goToSlide(i);
                });
                indicatorsContainer.appendChild(indicator);
            }
        }

        createIndicators();

        function updateCarousel() {
            const cardWidth = cards[0].offsetWidth;
            const gap = 30;
            const offset = currentIndex * (cardWidth + gap);
            carousel.style.transform = `translateX(-${offset}px)`;
            
            // Update indicators
            const indicators = document.querySelectorAll('.indicator');
            indicators.forEach(function(ind, idx) {
                if (idx === currentIndex) {
                    ind.classList.add('active');
                } else {
                    ind.classList.remove('active');
                }
            });
            
            // Update button states
            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex >= maxIndex;
        }

        function moveCarousel(direction) {
            currentIndex += direction;
            currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));
            updateCarousel();
        }

        function goToSlide(index) {
            currentIndex = index;
            updateCarousel();
        }

        prevBtn.addEventListener('click', function() {
            moveCarousel(-1);
        });

        nextBtn.addEventListener('click', function() {
            moveCarousel(1);
        });

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') moveCarousel(-1);
            if (e.key === 'ArrowRight') moveCarousel(1);
        });

        // Touch/Swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        });

        carousel.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        function handleSwipe() {
            if (touchStartX - touchEndX > 50) moveCarousel(1);
            if (touchEndX - touchStartX > 50) moveCarousel(-1);
        }

        // Update on window resize
        window.addEventListener('resize', function() {
            cardsPerView = getCardsPerView();
            maxIndex = Math.max(0, totalCards - cardsPerView);
            currentIndex = Math.min(currentIndex, maxIndex);
            createIndicators();
            updateCarousel();
        });

        // Smooth Scrolling
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Scroll to Top Button
        const scrollToTopBtn = document.getElementById('scrollTopBtn');
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.project-card, .skill-category, .achievement-card').forEach(function(el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

        // Interactive hover effects for skill tags
        document.querySelectorAll('.skill-tag').forEach(function(tag) {
            tag.addEventListener('click', function() {
                this.style.transform = 'scale(1.2)';
                const self = this;
                setTimeout(function() {
                    self.style.transform = 'scale(1)';
                }, 200);
            });
        });
    