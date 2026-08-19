// Welcome Button

const welcomeButton = document.getElementById("welcomeBtn");

welcomeButton.addEventListener("click", function () {
    alert("Welcome to my Portfolio Website!");
});


// Contact Form

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    formMessage.textContent =
        "Thank you, " + name + "! Your message has been received.";

    contactForm.reset();
});


// Automatically Display Current Year

const yearElement = document.getElementById("year");

const currentYear = new Date().getFullYear();

yearElement.textContent = currentYear;