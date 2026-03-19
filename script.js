// Mobile menu navigation toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    updateHamburgerIcon();
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        if(navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            updateHamburgerIcon();
        }
    });
});

function updateHamburgerIcon() {
    if(navLinks.classList.contains('active')) {
        hamburger.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    }
}

// Navbar styling on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetElement = document.querySelector(this.getAttribute('href'));
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});

// Gallery Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
            if(filterValue === 'all' || item.classList.contains(filterValue)) {
                item.classList.remove('hide');
                // Small trick to trigger animation
                setTimeout(() => {
                    item.style.opacity = "1";
                    item.style.transform = "scale(1)";
                }, 10);
            } else {
                item.style.opacity = "0";
                item.style.transform = "scale(0.8)";
                setTimeout(() => {
                    item.classList.add('hide');
                }, 300);
            }
        });
    });
});

// Lightbox for Gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');
const prevLightbox = document.querySelector('.prev-lightbox');
const nextLightbox = document.querySelector('.next-lightbox');

let currentGalleryImages = [];
let currentImageIndex = 0;

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // Collect currently visible images based on filter
        currentGalleryImages = Array.from(document.querySelectorAll('.gallery-item:not(.hide) img'));
        
        const clickedImg = item.querySelector('img');
        currentImageIndex = currentGalleryImages.indexOf(clickedImg);
        
        showLightboxImage(currentImageIndex);
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent scrolling when modal is open
    });
});

function showLightboxImage(index) {
    if (index < 0) {
        index = currentGalleryImages.length - 1;
    } else if (index >= currentGalleryImages.length) {
        index = 0;
    }
    currentImageIndex = index;
    const currentImg = currentGalleryImages[currentImageIndex];
    lightboxImg.setAttribute('src', currentImg.getAttribute('src'));
    const imgAlt = currentImg.getAttribute('alt');
    lightboxImg.setAttribute('alt', imgAlt ? imgAlt + ' - Fullscreen View' : 'Raw Events Gallery Image View');
}

if (prevLightbox) {
    prevLightbox.addEventListener('click', (e) => {
        e.stopPropagation(); // prevent closing lightbox
        showLightboxImage(currentImageIndex - 1);
    });
}

if (nextLightbox) {
    nextLightbox.addEventListener('click', (e) => {
        e.stopPropagation(); // prevent closing lightbox
        showLightboxImage(currentImageIndex + 1);
    });
}

closeLightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // enable scrolling
});

lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Form Submission handling
const form = document.getElementById('booking-form');
const formMessage = document.getElementById('form-message');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent actual form submission
        
        // Animate button text briefly
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Sending...';
        
        // Simulate API request or processing time
        setTimeout(() => {
            formMessage.classList.remove('hidden');
            form.reset();
            submitBtn.innerText = originalText;
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 5000);
        }, 1500);
    });
}

// Intersection Observer for scroll animations (fade-in-section)
const fadeElements = document.querySelectorAll('.fade-in-section');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

fadeElements.forEach(el => {
    appearOnScroll.observe(el);
});
