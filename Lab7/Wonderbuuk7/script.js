// =========================================
// 1. SCROLL PROGRESS BAR & ACTIVE NAV HIGHLIGHT
// =========================================
window.addEventListener('scroll', () => {
    // Update top scroll progress bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('scrollProgressBar').style.width = scrolled + '%';

    // Highlight active link in side navigation
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(currentSection)) {
            link.classList.add('active');
        }
    });
});

// =========================================
// 2. AUTOMATIC SLIDESHOW
// =========================================
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName('mySlides');
    const dots = document.getElementsByClassName('dot');

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = 'none';
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active-dot');
    }

    slides[slideIndex - 1].style.display = 'block';
    dots[slideIndex - 1].classList.add('active-dot');

    // Change slide every 3.5 seconds
    setTimeout(showSlides, 3500);
}

// Start slideshow on page load
showSlides();

// =========================================
// 3. COLLAPSIBLE ACCORDION SECTIONS
// =========================================
const collapsibles = document.querySelectorAll('.collapsible');

collapsibles.forEach(button => {
    button.addEventListener('click', function () {
        this.classList.toggle('active');
        const content = this.nextElementSibling;

        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });
});

// =========================================
// 4. FORM SUBMISSION INTERACTION
// =========================================
document.getElementById('authForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const emailValue = document.getElementById('email').value;
    const feedback = document.getElementById('formMessage');
    
    feedback.textContent = `Welcome back, ${emailValue}!`;
    this.reset();
});