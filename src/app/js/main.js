document.addEventListener("DOMContentLoaded", function () {

    function showPersonName() {
        const personName = document.getElementById("personName");

        personName.textContent = "Mathew Smith";
    }

    showPersonName();

});

const toggleButtons = document.querySelectorAll(".toggle-btn");

toggleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const section = button.closest(".cv-section");
        const content = section.querySelector(".section-content");

        content.classList.toggle("hidden");
        button.classList.toggle("rotated");

        const isExpanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", !isExpanded);
    });
}); 

const experienceData = [
    {
        title: "Junior Web Designer",
        date: "Present",
        company: "Creative Studio / Remote",
        description: "Creating responsive web layouts, working with HTML and CSS, and developing interface concepts."
    },
    {
        title: "Graphic Design Student",
        date: "2023–2025",
        company: "Design Projects / Ukraine",
        description: "Designed visual materials and practiced typography, composition, color theory and digital design."
    }
];

function renderExperience() {
    const container = document.getElementById("experienceList");

    container.innerHTML = "";

    experienceData.forEach(function(item) {
        container.innerHTML += `
            <article class="experience-item">
                <h3>${item.title}</h3>

                <p>
                    <span class="date-label">${item.date}</span>
                    <strong>${item.company}</strong>
                </p>

                <p>${item.description}</p>
            </article>
        `;
    });
}

renderExperience(); 