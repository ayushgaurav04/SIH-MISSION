 document.addEventListener('DOMContentLoaded', function() {
            // Smooth scroll reveal animations
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.section-title, .integration-form').forEach(el => {
                observer.observe(el);
            });

            // File upload functionality
            const fileUpload = document.getElementById('fileUpload');
            const fileInput = document.getElementById('dataFiles');
            const fileList = document.getElementById('fileList');

            fileUpload.addEventListener('click', () => fileInput.click());

            fileUpload.addEventListener('dragover', function(e) {
                e.preventDefault();
                this.classList.add('dragover');
            });

            fileUpload.addEventListener('dragleave', function(e) {
                e.preventDefault();
                this.classList.remove('dragover');
            });

            fileUpload.addEventListener('drop', function(e) {
                e.preventDefault();
                this.classList.remove('dragover');
                const files = e.dataTransfer.files;
                handleFiles(files);
            });

            fileInput.addEventListener('change', function(e) {
                handleFiles(e.target.files);
            });

            function handleFiles(files) {
                fileList.innerHTML = '';
                for (let file of files) {
                    const fileItem = document.createElement('div');
                    fileItem.style.cssText = `
                        background: rgba(255,255,255,0.1);
                        padding: 10px;
                        margin: 10px 0;
                        border-radius: 8px;
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        animation: slideInRight 0.3s ease;
                    `;
                    fileItem.innerHTML = `
                        <i class="fas fa-file"></i>
                        <span>${file.name}</span>
                        <span style="margin-left: auto; font-size: 0.9rem; opacity: 0.7;">${(file.size/1024/1024).toFixed(2)}MB</span>
                    `;
                    fileList.appendChild(fileItem);
                }
            }

            // Form submission with mood selection
            const form = document.getElementById('integrationForm');
            const moodModal = document.getElementById('moodModal');
            const moodOptions = document.querySelectorAll('.mood-option');
            const moodSubmit = document.getElementById('moodSubmit');
            const successMessage = document.getElementById('successMessage');
            const submitBtn = document.getElementById('submitBtn');
            const btnText = document.getElementById('btnText');
            const btnLoading = document.getElementById('btnLoading');

            let selectedMood = null;

            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Show loading state
                btnText.style.display = 'none';
                btnLoading.style.display = 'inline';
                submitBtn.disabled = true;

                // Simulate processing time
                setTimeout(() => {
                    btnText.style.display = 'inline';
                    btnLoading.style.display = 'none';
                    submitBtn.disabled = false;
                    
                    // Show mood selection modal
                    moodModal.classList.add('show');
                }, 2000);
            });

            // Mood selection functionality
            moodOptions.forEach(option => {
                option.addEventListener('click', function() {
                    moodOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                    selectedMood = this.dataset.mood;
                    moodSubmit.disabled = false;
                    
                    // Add selection animation
                    this.style.animation = 'none';
                    setTimeout(() => {
                        this.style.animation = 'pulse 0.5s ease';
                    }, 10);
                });
            });

            moodSubmit.addEventListener('click', function() {
                if (selectedMood) {
                    moodModal.classList.remove('show');
                    
                    // Show success message
                    setTimeout(() => {
                        successMessage.classList.add('show');
                        
                        // Auto hide success message
                        setTimeout(() => {
                            successMessage.classList.remove('show');
                            
                            // Reset form
                            form.reset();
                            fileList.innerHTML = '';
                            selectedMood = null;
                            moodOptions.forEach(opt => opt.classList.remove('selected'));
                            moodSubmit.disabled = true;
                        }, 3000);
                    }, 500);
                }
            });

            // Form input animations
            const inputs = document.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentElement.style.transform = 'scale(1.02)';
                    this.parentElement.style.transition = 'transform 0.3s ease';
                });

                input.addEventListener('blur', function() {
                    this.parentElement.style.transform = 'scale(1)';
                });
            });

            // Parallax effect for floating shapes
            document.addEventListener('mousemove', function(e) {
                const shapes = document.querySelectorAll('.floating-shapes');
                const mouseX = e.clientX / window.innerWidth;
                const mouseY = e.clientY / window.innerHeight;

                shapes.forEach((shape, index) => {
                    const speed = (index + 1) * 0.3;
                    const x = (mouseX * speed * 20) - (speed * 10);
                    const y = (mouseY * speed * 20) - (speed * 10);
                    shape.style.transform = `translate(${x}px, ${y}px) scale(${0.6 + index * 0.1})`;
                });
            });

            // Add custom CSS animation for pulse effect
            const style = document.createElement('style');
            style.textContent = `
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                    100% { transform: scale(1); }
                }
                @keyframes slideInRight {
                    from { transform: translateX(50px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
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