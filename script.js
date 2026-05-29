document.addEventListener("DOMContentLoaded", () => {
    
    // 1. PRELOADER TERMINATION
    const preloader = document.getElementById("preloader");
    window.addEventListener("load", () => {
        if(preloader) {
            preloader.style.opacity = "0";
            setTimeout(() => preloader.style.display = "none", 500);
        }
    });
    // Fallback safe closure
    setTimeout(() => { if(preloader) preloader.style.display = "none"; }, 2500);

    // 2. STICKY NAVBAR MANAGEMENT
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if(window.scrollY > 50) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
    });

    // 3. MOBILE MENU HAMBURGER SWITCH
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    if(hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            hamburger.classList.toggle("open");
        });
        // Auto close mobile drawer on element selection
        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                hamburger.classList.remove("open");
            });
        });
    }

    // 4. PORTFOLIO FILTER SELECTION MATRIX
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const filterValue = btn.getAttribute("data-filter");
            
            galleryItems.forEach(item => {
                if(filterValue === "all" || item.getAttribute("data-category") === filterValue) {
                    item.classList.remove("hide");
                } else {
                    item.classList.add("hide");
                }
            });
        });
    });

    // 5. TESTIMONIAL SLIDER INTERACTION ENGINE
    const track = document.getElementById("testimonialTrack");
    const cards = document.querySelectorAll(".testimonial-card");
    const prevBtn = document.getElementById("testiPrev");
    const nextBtn = document.getElementById("testiNext");
    const dotsContainer = document.getElementById("testiDots");
    
    if(track && cards.length > 0) {
        let currentIndex = 0;
        
        // Generate Navigation Dots Dynamically
        cards.forEach((_, i) => {
            const dot = document.createElement("div");
            dot.classList.add("dot");
            if(i === 0) dot.classList.add("active");
            dot.addEventListener("click", () => moveSlider(i));
            dotsContainer.appendChild(dot);
        });
        
        const dots = document.querySelectorAll(".dot");
        
        function moveSlider(index) {
            currentIndex = index;
            if(currentIndex < 0) currentIndex = cards.length - 1;
            if(currentIndex >= cards.length) currentIndex = 0;
            
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach(d => d.classList.remove("active"));
            if(dots[currentIndex]) dots[currentIndex].classList.add("active");
        }
        
        if(nextBtn) nextBtn.addEventListener("click", () => moveSlider(currentIndex + 1));
        if(prevBtn) prevBtn.addEventListener("click", () => moveSlider(currentIndex - 1));
        
        // Auto Transition Loop Loop
        setInterval(() => moveSlider(currentIndex + 1), 6000);
    }

    // 6. NUMERICAL COUNTER ANIMATOR (INTERSECTION OBSERVER BASED)
    const statsSection = document.getElementById("stats");
    const statNums = document.querySelectorAll(".stat-num");
    
    if(statsSection && statNums.length > 0) {
        let animated = false;
        const observer = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting && !animated) {
                statNums.forEach(num => {
                    const target = parseInt(num.getAttribute("data-target"));
                    let current = 0;
                    const duration = 1500; //ms
                    const steps = 50;
                    const increment = target / steps;
                    const stepTime = duration / steps;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if(current >= target) {
                            num.textContent = target + (target === 99 ? "%" : "+");
                            clearInterval(timer);
                        } else {
                            num.textContent = Math.floor(current) + "+";
                        }
                    }, stepTime);
                });
                animated = true;
            }
        }, { threshold: 0.3 });
        observer.observe(statsSection);
    }

    // 7. SCROLL EVENT DRIVEN REVEAL ANIMATOR & BACK-TO-TOP TARGETING
    const backTopBtn = document.getElementById("backTop");
    const revealElements = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");
    
    const scrollHandler = () => {
        // Toggle Back-To-Top trigger point
        if(window.scrollY > 400) {
            backTopBtn.classList.add("active");
        } else {
            backTopBtn.classList.remove("active");
        }
        
        // Dynamic Element Reveal Calculation
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if(elementTop < windowHeight * 0.85) {
                el.classList.add("reveal-visible");
            }
        });
    };

    window.addEventListener("scroll", scrollHandler);
    scrollHandler(); // Instant initialization check

    if(backTopBtn) {
        backTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});