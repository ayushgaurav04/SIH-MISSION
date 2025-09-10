        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('contactForm');
            const inputs = document.querySelectorAll('input, textarea');
            const submitBtn = document.querySelector('.submit-btn');

            // Add focus animations to form inputs
            inputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentElement.style.transform = 'scale(1.02)';
                    this.parentElement.style.transition = 'transform 0.3s ease';
                });

                input.addEventListener('blur', function() {
                    this.parentElement.style.transform = 'scale(1)';
                });

                // Typing animation
                input.addEventListener('input', function() {
                    this.style.borderColor = '#ffffff';
                    setTimeout(() => {
                        this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                    }, 500);
                });
            });

            // Form submission with animation
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Button loading animation
                submitBtn.innerHTML = 'Sending...';
                submitBtn.style.background = 'linear-gradient(45deg, #cccccc, #999999)';
                submitBtn.disabled = true;

                // Simulate form submission
                setTimeout(() => {
                    submitBtn.innerHTML = 'Message Sent! ✓';
                    submitBtn.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
                    submitBtn.style.color = '#ffffff';
                    
                    // Reset form after animation
                    setTimeout(() => {
                        form.reset();
                        submitBtn.innerHTML = 'Send Message';
                        submitBtn.style.background = 'linear-gradient(45deg, #ffffff, #f0f0f0)';
                        submitBtn.style.color = '#000000';
                        submitBtn.disabled = false;
                    }, 2000);
                }, 1500);
            });

            // Info cards hover effects
            const infoCards = document.querySelectorAll('.info-card');
            infoCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    const icon = this.querySelector('.icon');
                    icon.style.transform = 'scale(1.3) rotate(10deg)';
                    icon.style.transition = 'transform 0.3s ease';
                });

                card.addEventListener('mouseleave', function() {
                    const icon = this.querySelector('.icon');
                    icon.style.transform = 'scale(1) rotate(0deg)';
                });
            });

            // Scroll animations
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);

            // Mouse trail effect
            let mouseTrail = [];
            document.addEventListener('mousemove', function(e) {
                mouseTrail.push({x: e.clientX, y: e.clientY, time: Date.now()});
                
                // Limit trail length
                if (mouseTrail.length > 10) {
                    mouseTrail.shift();
                }
                
                // Clean up old trail points
                mouseTrail = mouseTrail.filter(point => Date.now() - point.time < 500);
            });

            // Parallax effect for floating shapes
            document.addEventListener('mousemove', function(e) {
                const shapes = document.querySelectorAll('.floating-shapes');
                const mouseX = e.clientX / window.innerWidth;
                const mouseY = e.clientY / window.innerHeight;

                shapes.forEach((shape, index) => {
                    const speed = (index + 1) * 0.5;
                    const x = (mouseX * speed * 10) - (speed * 5);
                    const y = (mouseY * speed * 10) - (speed * 5);
                    shape.style.transform = `translate(${x}px, ${y}px) scale(${0.5 + index * 0.1})`;
                });
            });

            // Smooth reveal animations on scroll
            function revealOnScroll() {
                const elements = document.querySelectorAll('.contact-form, .contact-info, .info-card');
                elements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = 150;
                    
                    if (elementTop < window.innerHeight - elementVisible) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }
                });
            }

            window.addEventListener('scroll', revealOnScroll);
            revealOnScroll(); // Initial check
        });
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