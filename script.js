document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Animación de Inicio (Loader a Navbar) ---
    const fullName = "Jose Alejandro Del Rio M.";
    const typingElement = document.getElementById("typing-name");
    const loadingBar = document.getElementById("loading-bar");
    const navbar = document.getElementById("navbar");
    const mainContent = document.getElementById("main-content");
    
    let charIndex = 0;
    const typingSpeed = 60; // milisegundos por letra

    function typeText() {
        if (charIndex < fullName.length) {
            typingElement.innerHTML += fullName.charAt(charIndex);
            charIndex++;
            // Avanzar la barra de carga proporcionalmente
            const progress = (charIndex / fullName.length) * 100;
            loadingBar.style.width = `${progress}%`;
            
            setTimeout(typeText, typingSpeed);
        } else {
            // Cuando termina de escribir, iniciar transición
            setTimeout(() => {
                navbar.classList.remove("loading-state");
                navbar.classList.add("loaded-state");
                
                // Mostrar el contenido bento
                setTimeout(() => {
                    mainContent.classList.add("visible");
                    animateSkills(); // Disparar animacion de barras
                }, 800); // Esperar a que la nav suba

            }, 500); // Pausa dramática al terminar de cargar
        }
    }

    // Iniciar secuencia de carga
    setTimeout(typeText, 500);


    // --- 2. Menú Móvil ---
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");

    hamburger.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
    });

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll(".mobile-link").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });
    });


    // --- 3. Animación de Barras de Aptitudes ---
    function animateSkills() {
        const skillBars = document.querySelectorAll(".skill-bar-fill");
        
        // Usamos Intersection Observer para que se animen solo cuando son visibles
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetWidth = bar.getAttribute("data-width");
                    bar.style.width = targetWidth;
                    observer.unobserve(bar); // Solo animar una vez
                }
            });
        }, { threshold: 0.5 });

        skillBars.forEach(bar => observer.observe(bar));
    }


    // --- 4. Lógica del Carrusel de Proyectos ---
    const carousel = document.getElementById("carousel");
    const btnPrev = document.getElementById("prev-btn");
    const btnNext = document.getElementById("next-btn");

    btnNext.addEventListener("click", () => {
        const cardWidth = carousel.querySelector(".carousel-card").offsetWidth;
        carousel.scrollBy({ left: cardWidth + 20, behavior: "smooth" }); // 20px es el gap
    });

    btnPrev.addEventListener("click", () => {
        const cardWidth = carousel.querySelector(".carousel-card").offsetWidth;
        carousel.scrollBy({ left: -(cardWidth + 20), behavior: "smooth" });
    });
});