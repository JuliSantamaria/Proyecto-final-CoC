let menu = document.querySelector('#menu');

let menu_bar = document.querySelector('#menu-bar');

    menu_bar.addEventListener('click', function() {

        menu.classList.toggle('menu-toggle');
    });

// Carousel Logic
const menuLinks = document.querySelectorAll('.menuimg li a');
const slides = document.querySelectorAll('ul.slider li');

menuLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all slides
        slides.forEach(slide => slide.classList.remove('active-slide'));
        
        // Get the target slide ID from the href attribute
        const targetId = this.getAttribute('href').substring(1);
        
        // Add active class to the target slide
        const targetSlide = document.getElementById(targetId);
        if (targetSlide) {
            targetSlide.classList.add('active-slide');
        }
    });
});