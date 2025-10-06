// In script.js

// Options for the Typed.js instance
const options = {
    strings: ["Aspiring Software Developer", "Creative Problem-Solver", "Lifelong Learner"],
    typeSpeed: 50,  // Speed of typing in milliseconds
    backSpeed: 25,  // Speed of deleting in milliseconds
    loop: true      // Whether to loop the animation
};

// Create a new Typed.js instance
const typed = new Typed('#typed-text', options);
// Scroll Animation Logic
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            // Optional: To make the animation repeat every time you scroll up and down
            // entry.target.classList.remove('show');
        }
    });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));
// Scroll to Top Button Logic
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Show the button when the user scrolls down 200px from the top
window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
};