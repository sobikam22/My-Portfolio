// In script.js

// ========================================= //
// TYPING ANIMATION LOGIC                //
// ========================================= //
const options = {
    strings: ["Aspiring Software Developer", "Creative Problem-Solver", "Lifelong Learner"],
    typeSpeed: 50,
    backSpeed: 25,
    loop: true
};
const typed = new Typed('#typed-text', options);

// ========================================= //
// SCROLL ANIMATION LOGIC                //
// ========================================= //
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

// ========================================= //
// SCROLL TO TOP BUTTON LOGIC            //
// ========================================= //
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
};

// ========================================= //
// MODAL LOGIC                           //
// ========================================= //

// --- THIS WAS THE MISSING PART ---
// 1. GET ALL THE NECESSARY ELEMENTS
const modal = document.getElementById("projectModal");
const closeModalBtn = document.querySelector(".close-button");
const projectCards = document.querySelectorAll(".project-card");
// --- END OF MISSING PART ---


// 2. LOGIC TO OPEN THE MODAL
projectCards.forEach(card => {
  card.addEventListener("click", () => {
    // Get data from attributes
    const imageSrc = card.getAttribute("data-image");
    const title = card.getAttribute("data-title");
    const description = card.getAttribute("data-description");
    const codeLink = card.getAttribute("data-code-link");
    const techString = card.getAttribute("data-tech");

    // Populate the modal
    document.getElementById("modalImage").src = imageSrc;
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDescription").innerText = description;
    document.getElementById("modalCodeLink").href = codeLink;

    // Logic for tech tags
    const techContainer = document.getElementById("modalTechContainer");
    techContainer.innerHTML = "";
    const technologies = techString.split(',').map(tech => tech.trim());
    technologies.forEach(tech => {
      const techElement = document.createElement('span');
      techElement.className = 'tech-tag';
      techElement.innerText = tech;
      techContainer.appendChild(techElement);
    });

    // Show the modal
    modal.style.display = "block";
  });
});

// 3. LOGIC TO CLOSE THE MODAL
closeModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
  }
});