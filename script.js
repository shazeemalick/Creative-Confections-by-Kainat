const products = [
    // Bouquets
    { id: 1, category: "bouquet", name: "Blue & White Combination Bouquet", price: "PKR 4,000", image: "assets/bouquet/blue-white-combination-bouquet.png", desc: "A beautiful handcrafted crochet creation." },
    { id: 2, category: "bouquet", name: "Purple Bouquet", price: "PKR 3,500", image: "assets/bouquet/purple-bouquet.png", desc: "A beautiful handcrafted crochet creation." },
    { id: 3, category: "bouquet", name: "Red & Black Combination Bouquet", price: "PKR 4,000", image: "assets/bouquet/red-black-combination-bouquet.png", desc: "A beautiful handcrafted crochet creation." },
    { id: 4, category: "bouquet", name: "Red Bouquet", price: "PKR 3,500", image: "assets/bouquet/red-bouquet.png", desc: "A beautiful handcrafted crochet creation." },

    // Flowers (Single)
    { id: 5, category: "flowers", name: "Fluzzy Purple Flower", price: "PKR 500", image: "assets/fluzzy-flowers/fluzzy-purple-flower.png", desc: "A beautiful handcrafted crochet creation." },
    { id: 6, category: "flowers", name: "Fluzzy Red Flower", price: "PKR 500", image: "assets/fluzzy-flowers/fluzzy-red-flower.png", desc: "A beautiful handcrafted crochet creation." },
    { id: 7, category: "flowers", name: "Fluzzy Sky Blue Flower", price: "PKR 500", image: "assets/fluzzy-flowers/fluzzy-skyblue-flower.png", desc: "A beautiful handcrafted crochet creation." },
    { id: 8, category: "flowers", name: "Fluzzy Sunflower (Red)", price: "PKR 500", image: "assets/fluzzy-flowers/fluzzy-sunflower-red.png", desc: "A beautiful handcrafted crochet creation." },
];

document.addEventListener("DOMContentLoaded", () => {

    // --- Shared Logic (Cursor, Nav) ---

    // Custom Cursor
    const cursorDot = document.querySelector("[data-cursor-dot]");
    const cursorOutline = document.querySelector("[data-cursor-outline]");

    if (cursorDot && cursorOutline) {
        window.addEventListener("mousemove", (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            gsap.to(cursorOutline, { x: posX, y: posY, duration: 0.15, ease: "power2.out" });
        });

        document.querySelectorAll('a, button, .product-card, .filter-btn').forEach(el => {
            el.addEventListener("mouseenter", () => gsap.to(cursorOutline, { scale: 1.5, borderColor: "#218380", backgroundColor: "rgba(33, 131, 128, 0.1)" }));
            el.addEventListener("mouseleave", () => gsap.to(cursorOutline, { scale: 1, borderColor: "#FFC4C4", backgroundColor: "transparent" }));
        });
    }

    // Mobile Menu Toggle - Simplified to CSS-based toggle
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const closeMenu = document.getElementById('closeMenu');

    // Premium GSAP Glow Animation inside Sidebar
    const menuBrand = document.querySelector(".menu-brand");
    if (menuBrand) {
        gsap.to(menuBrand, {
            textShadow: "0 0 20px rgba(255, 196, 196, 0.8), 0 0 40px rgba(255, 196, 196, 0.4)",
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }

    function openMobileMenu() {
        mobileMenu.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (hamburger) {
        hamburger.addEventListener('click', openMobileMenu);
    }

    if (closeMenu) {
        closeMenu.addEventListener('click', closeMobileMenu);
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileMenu);
    }

    // Close menu when clicking links
    document.querySelectorAll('.mobile-menu .nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // --- Page Specific Logic ---
    const homeGrid = document.getElementById("product-grid");
    const catalogGrid = document.getElementById("catalog-grid");

    // 1. Home Page "Fresh Picks" (Limit to top 4)
    if (homeGrid) {
        // Animations
        initHomeAnimations();
    }

    // 2. Products Catalog Page
    if (catalogGrid) {
        // Check URL for filter parameter
        const urlParams = new URLSearchParams(window.location.search);
        const filterParam = urlParams.get('filter') || 'all';

        // Render with URL filter
        renderCatalog(filterParam);

        // Update active button based on URL
        const buttons = document.querySelectorAll(".filter-btn");
        buttons.forEach(btn => {
            if (btn.getAttribute('data-filter') === filterParam) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Filter Logic
        buttons.forEach(btn => {
            btn.addEventListener("click", () => {
                // Update Active State
                buttons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                // Filter
                const category = btn.getAttribute("data-filter");
                filterCatalog(category);
            });
        });

        // Back to Top Button
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 300) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            });

            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Hero Animations - with proper initial state
        gsap.set(".filter-btn", { opacity: 1, y: 0 }); // Ensure buttons are visible
        gsap.from(".products-hero-title", { y: 50, opacity: 0, duration: 1, ease: "power3.out" });
        gsap.from(".products-hero-subtitle", { y: 30, opacity: 0, duration: 0.8, delay: 0.2, ease: "power3.out" });
        gsap.from(".stat", { y: 20, opacity: 0, stagger: 0.1, duration: 0.8, delay: 0.4, ease: "power2.out" });
        gsap.from(".filter-btn", { y: 20, opacity: 0, stagger: 0.05, duration: 0.8, ease: "power2.out", delay: 0.6 });
    }

    // --- Helper Functions ---

    function createCard(product) {
        const card = document.createElement("div");
        card.classList.add("product-card", "catalog-item");
        card.setAttribute("data-category", product.category);

        const waMessage = encodeURIComponent(`Hi Creative Confections! I'm interested in the "${product.name}" (${product.price}).`);
        const waLink = `https://wa.me/923704440344?text=${waMessage}`;

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <span class="price">${product.price}</span>
                <p style="font-size: 0.9rem; margin-bottom: 1rem; color: #666;">${product.desc}</p>
                <a href="${waLink}" target="_blank" class="btn-card-whatsapp">
                    <i class="fa-brands fa-whatsapp"></i> Buy on WhatsApp
                </a>
            </div>
        `;
        return card;
    }


    function renderCatalog(filter) {
        if (!catalogGrid) return;

        const existingCards = catalogGrid.querySelectorAll('.product-card');

        // If there are existing cards, fade them out first
        if (existingCards.length > 0) {
            gsap.to(existingCards, {
                opacity: 0,
                y: 20,
                duration: 0.3,
                stagger: 0.05,
                ease: "power2.in",
                onComplete: () => {
                    updateCatalog(filter);
                }
            });
        } else {
            updateCatalog(filter);
        }
    }

    function updateCatalog(filter) {
        catalogGrid.innerHTML = "";
        const filtered = filter === "all" ? products : products.filter(p => p.category === filter);

        // Update product count
        const productCount = document.getElementById('product-count');
        if (productCount) {
            gsap.to(productCount, {
                innerText: filtered.length,
                duration: 0.5,
                snap: { innerText: 1 },
                ease: "power2.out"
            });
        }

        // Show empty state if no products
        const emptyState = document.getElementById('empty-state');
        if (filtered.length === 0) {
            if (emptyState) emptyState.style.display = 'block';
            catalogGrid.style.display = 'none';
            return;
        } else {
            if (emptyState) emptyState.style.display = 'none';
            catalogGrid.style.display = 'grid';
        }

        filtered.forEach((product, index) => {
            const card = createCard(product);
            // Set initial state for animation
            card.style.opacity = "0";
            card.style.transform = "translateY(50px)";
            catalogGrid.appendChild(card);

            // Stagger Animation
            gsap.to(card, {
                y: 0,
                opacity: 1,
                duration: 0.5,
                delay: index * 0.08,
                ease: "power2.out"
            });
        });
    }

    function filterCatalog(category) {
        renderCatalog(category);
    }

    function initHomeAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        // Loader
        const tl = gsap.timeline();
        tl.to(".flower-loader", { rotation: 360, duration: 1.5, ease: "back.out(1.7)" })
            .to(".loader-text", { opacity: 0, y: -20, duration: 0.5 })
            .to(".loader", { y: "-100%", duration: 1, ease: "power4.inOut" })
            .from(".hero-badge", { y: 20, opacity: 0, duration: 0.5 }, "-=0.2")
            .from(".hero-title .word", { y: 50, opacity: 0, stagger: 0.05, duration: 0.8, ease: "back.out(1.7)" }, "-=0.3")
            .from(".hero-subtitle", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
            .from(".hero-cta-group a", { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.6")
            .from(".trust-badges .badge", { x: -20, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.4")
            .from(".hero-image-container", { scale: 0.8, opacity: 0, duration: 1, ease: "power2.out" }, "-=1")
            .from(".decorative-ring", { opacity: 0, duration: 1, stagger: 0.2 }, "-=0.5")
            .from(".info-card", { scale: 0, opacity: 0, duration: 0.5, stagger: 0.2, ease: "back.out(2)" }, "-=0.2");

        // Background Elements Parallax
        gsap.to(".gradient-orb", { y: -30, duration: 4, repeat: -1, yoyo: true, stagger: 1, ease: "sine.inOut" });

        // Sections - Removed product animations per user request

        // FAQ
        const faqItems = document.querySelectorAll(".faq-item");
        faqItems.forEach(item => {
            const q = item.querySelector(".faq-question");
            q.addEventListener("click", () => {
                const isActive = q.classList.contains("active");
                document.querySelectorAll(".faq-question").forEach(el => { el.classList.remove("active"); el.nextElementSibling.style.maxHeight = null; });
                if (!isActive) {
                    q.classList.add("active");
                    item.querySelector(".faq-answer").style.maxHeight = item.querySelector(".faq-answer").scrollHeight + "px";
                }
            });
        });

        // Testimonials
        const testimonials = document.querySelectorAll(".testimonial-card");
        const dots = document.querySelectorAll(".dot");
        if (testimonials.length > 0) {
            let current = 0;
            const show = (idx) => {
                testimonials.forEach((c, i) => {
                    c.classList.toggle("active", i === idx);
                    if (dots[i]) dots[i].classList.toggle("active", i === idx);
                });
                current = idx;
            };
            dots.forEach((d, i) => d.addEventListener("click", () => show(i)));
            setInterval(() => show((current + 1) % testimonials.length), 5000);
        }

        // Category Cards Animation - Disabled per user request

        // Timeline Cards Animation
        const timelineItems = document.querySelectorAll('.timeline-item');
        if (timelineItems.length > 0) {
            timelineItems.forEach((item, index) => {
                gsap.from(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                    },
                    x: index % 2 === 0 ? -100 : 100,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out'
                });
            });
        }

        // Text Reveals
        gsap.utils.toArray(".section-header h2").forEach(header => {
            gsap.from(header, {
                scrollTrigger: { trigger: header, start: "top 80%" },
                y: 50, opacity: 0, duration: 1, ease: "power3.out"
            });
        });
    }
});
