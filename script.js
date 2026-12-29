const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', function(event) {

    event.preventDefault();

    formStatus.textContent =
        'Thank you! Your message has been submitted successfully (demo).';

    contactForm.reset();

});