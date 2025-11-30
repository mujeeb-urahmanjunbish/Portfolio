document.addEventListener('DOMContentLoaded', function() {

    // ==============================================
    // === 1. NAVIGATION (HAMBURGER MENU & LINKS) ===
    // ==============================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark'); 
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars'); 
            }
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.querySelector('i').classList.remove('fa-xmark');
                    hamburger.querySelector('i').classList.add('fa-bars');
                }
            });
        });
    }

    // ==============================================
    // === 2. TYPEWRITER EFFECT ===
    // ==============================================
    function typeWriterEffect() {
        const element = document.querySelector('.typewriter');
        if (!element) return;

        const dataText = JSON.parse(element.getAttribute('data-text'));
        const speed = parseInt(element.getAttribute('data-speed')) || 100;
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentText = dataText[textIndex];
            
            if (!isDeleting) {
                element.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                if (charIndex === currentText.length) {
                    isDeleting = true;
                    setTimeout(type, 2000);
                    return;
                }
            } else {
                element.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                if (charIndex < 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % dataText.length;
                    setTimeout(type, 500);
                    return;
                }
            }
            setTimeout(type, isDeleting ? speed / 2 : speed);
        }
        type();
    }
    if (document.querySelector('.typewriter')) typeWriterEffect();


    // ==============================================
    // === 3. FOOTER YEAR UPDATE ===
    // ==============================================
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) currentYearElement.textContent = new Date().getFullYear();


    // ==============================================
    // === 4. SMOOTH SCROLLING ===
    // ==============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href').length > 1) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==============================================
    // === 5. HEADER SCROLL EFFECT ===
    // ==============================================
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.backgroundColor = 'var(--bg-dark)'; 
                header.style.boxShadow = '0 5px 20px rgba(0, 255, 255, 0.1)';
            } else {
                header.style.backgroundColor = 'rgba(10, 10, 31, 0.95)';
                header.style.boxShadow = 'none';
            }
        });
    }

    // ==============================================
    // === 6. REVEAL/INTERSECTION OBSERVER EFFECTS ===
    // ==============================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // ==============================================
    // === 7. MATRIX CANVAS EFFECT ===
    // ==============================================
    const canvas = document.getElementById('matrixCanvas');

    if (canvas) {
        const ctx = canvas.getContext('2d');

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight; 
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const binary = "01";
        const characters = binary.split("");

        const fontSize = 14;
        const columns = canvas.width / fontSize; 

        const drops = [];
        
        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }

        function draw() {
            ctx.fillStyle = "rgba(10, 10, 31, 0.05)"; 
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#00FFFF"; 
            ctx.font = fontSize + "px 'Share Tech Mono'"; 

            for (let i = 0; i < drops.length; i++) {
                const text = characters[Math.floor(Math.random() * characters.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        setInterval(draw, 33);
    }
    
    
    // ==============================================
    // === 8. CONTACT FORM EMAILJS SUBMISSION (NEW!) ===
    // ==============================================
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    // ⚠️ CRITICAL: REPLACE THESE PLACEHOLDERS WITH THE CLIENT'S ACTUAL IDs FROM EmailJS
    const SERVICE_ID = 'REPLACE_WITH_CLIENT_SERVICE_ID'; 
    const TEMPLATE_ID = 'REPLACE_WITH_CLIENT_TEMPLATE_ID'; 
    // ----------------------------------------------------------------------------------------

    // Check if the form and EmailJS library are available (emailjs is loaded in index.html)
    if (contactForm && typeof emailjs !== 'undefined') {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            const button = this.querySelector('button');
            button.disabled = true;
            formStatus.textContent = 'Sending...';
            formStatus.style.color = '#00FFFF';

            // Gather form data. Ensure your form inputs have names: 'name', 'email', 'message'
            const templateParams = {
                name: this.elements['name'].value,
                email: this.elements['email'].value,
                message: this.elements['message'].value
            };

            emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
                .then((response) => {
                    formStatus.textContent = 'Message sent successfully! Thank you.';
                    formStatus.style.color = 'lightgreen';
                    this.reset(); // Clear form fields
                }, (error) => {
                    console.error('FAILED...', error);
                    formStatus.textContent = 'Error: Failed to send message. Check console for details.';
                    formStatus.style.color = 'red';
                })
                .finally(() => {
                    button.disabled = false;
                    // Clear the status message after 3 seconds
                    setTimeout(() => {
                        if (formStatus.textContent.includes('successfully') || formStatus.textContent.includes('Error')) {
                            formStatus.textContent = '';
                        }
                    }, 3000);
                });
        });
    }

});