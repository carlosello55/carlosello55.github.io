// Functionality to handle Carlos's Contact Form Submission
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById('dev-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            // Stops the page from refreshing when the user clicks 'Send'
            event.preventDefault();

            // Pop-up a modern, coding-themed alert box for confirmation
            alert('>> INITIATING SECURE UPLOAD...\n>> STATUS: MESSAGE DATA RECEIVED.\n\nThank you for your message. Connection established.');

            // This clears the input fields back to empty
            this.reset();
        });
    }

});