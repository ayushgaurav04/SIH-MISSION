 // Show login modal after 1 second
        setTimeout(() => {
            const loginModal = document.getElementById('loginModal');
            if (loginModal) {
                loginModal.classList.add('show');
            }
        }, 1000);

        // Login functionality
        function handleLogin(event) {
            event.preventDefault();
            const emailField = document.getElementById('email');
            const passwordField = document.getElementById('password');
            
            if (!emailField || !passwordField) return;
            
            const email = emailField.value;
            const password = passwordField.value;
            
            // Simple validation
            if (email && password) {
                // Extract name from email for display
                const name = email.split('@')[0];
                const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
                
                // Show user info
                const userName = document.getElementById('userName');
                const userAvatar = document.getElementById('userAvatar');
                const userInfo = document.getElementById('userInfo');
                
                if (userName) userName.textContent = capitalizedName;
                if (userAvatar) userAvatar.textContent = capitalizedName.charAt(0).toUpperCase();
                if (userInfo) userInfo.style.display = 'flex';
                
                // Hide modal
                closeModal();
                
                // Show success message
                showNotification('Login successful! Welcome to EduGuard.', 'success');
            }
        }

        function logout() {
            const userInfo = document.getElementById('userInfo');
            if (userInfo) {
                userInfo.style.display = 'none';
            }
            showNotification('Logged out successfully.', 'info');
            
            // Reset form
            const emailField = document.getElementById('email');
            const passwordField = document.getElementById('password');
            if (emailField) emailField.value = '';
            if (passwordField) passwordField.value = '';
        }

        function closeModal() {
            const loginModal = document.getElementById('loginModal');
            if (loginModal) {
                loginModal.classList.remove('show');
            }
        }

        function skipLogin() {
            closeModal();
            showNotification('You can login anytime from the menu.', 'info');
        }

        function toggleMenu() {
            const navLinks = document.getElementById('navLinks');
            const menuToggle = document.getElementById('menuToggle');
            const userInfo = document.getElementById('userInfo');
            
            if (navLinks) navLinks.classList.toggle('show');
            if (menuToggle) menuToggle.classList.toggle('active');
            
            // Also toggle user info on mobile if logged in
            if (userInfo && userInfo.style.display === 'flex') {
                userInfo.classList.toggle('show');
            }
        }

        function showNotification(message, type = 'info') {
            // Create notification element
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#667eea'};
                color: white;
                padding: 15px 20px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 3000;
                animation: slideInRight 0.3s ease;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        // Wait for DOM to be fully loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Close modal when clicking outside
            const loginModal = document.getElementById('loginModal');
            if (loginModal) {
                loginModal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        closeModal();
                    }
                });
            }

            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                    
                    // Close mobile menu if open
                    if (window.innerWidth <= 768) {
                        const navLinks = document.getElementById('navLinks');
                        const menuToggle = document.getElementById('menuToggle');
                        if (navLinks) navLinks.classList.remove('show');
                        if (menuToggle) menuToggle.classList.remove('active');
                    }
                });
            });

            // Scroll animations
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                    }
                });
            }, observerOptions);

            // Observe all elements with animate-on-scroll class
            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                observer.observe(el);
            });

            // Counter animation for stats
            const animateCounter = (element, target) => {
                if (!element) return;
                
                const duration = 2000;
                const start = 0;
                const increment = target / (duration / 16);
                let current = start;

                const timer = setInterval(() => {
                    current += increment;
                    element.textContent = Math.floor(current) + (target === 40 || target === 85 ? '%' : '');
                    
                    if (current >= target) {
                        element.textContent = target + (target === 40 || target === 85 ? '%' : '');
                        clearInterval(timer);
                    }
                }, 16);
            };

            // Trigger counter animations when stats come into view
            const statsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const statNumbers = entry.target.querySelectorAll('.stat-number');
                        statNumbers.forEach((stat, index) => {
                            const targets = [40, 3, 85, 0];
                            setTimeout(() => {
                                animateCounter(stat, targets[index]);
                            }, index * 200);
                        });
                        statsObserver.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            const statsGrid = document.querySelector('.stats-grid');
            if (statsGrid) {
                statsObserver.observe(statsGrid);
            }

            // Add dynamic interactions to dashboard preview
            setInterval(() => {
                const indicators = document.querySelectorAll('.indicator');
                indicators.forEach(indicator => {
                    if (indicator) {
                        indicator.style.transform = 'scale(1.05)';
                        setTimeout(() => {
                            indicator.style.transform = 'scale(1)';
                        }, 200);
                    }
                });
            }, 5000);
        });

        // Header background change on scroll
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (header) {
                if (window.scrollY > 100) {
                    header.style.background = 'rgba(102, 126, 234, 0.95)';
                    header.style.backdropFilter = 'blur(20px)';
                } else {
                    header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                    header.style.backdropFilter = 'blur(10px)';
                }
            }
        });