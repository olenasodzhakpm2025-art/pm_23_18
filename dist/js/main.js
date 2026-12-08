document.addEventListener("DOMContentLoaded",function(){document.getElementById("personName").textContent="Mathew Smith"});let toggleButtons=document.querySelectorAll(".toggle-btn"),experienceData=(toggleButtons.forEach(function(t){t.addEventListener("click",function(){t.closest(".cv-section").querySelector(".section-content").classList.toggle("hidden"),t.classList.toggle("rotated");var e="true"===t.getAttribute("aria-expanded");t.setAttribute("aria-expanded",!e)})}),[{title:"Junior Web Designer",date:"Present",company:"Creative Studio / Remote",description:"Creating responsive web layouts, working with HTML and CSS, and developing interface concepts."},{title:"Graphic Design Student",date:"2023–2025",company:"Design Projects / Ukraine",description:"Designed visual materials and practiced typography, composition, color theory and digital design."}]);function renderExperience(){let t=document.getElementById("experienceList");t.innerHTML="",experienceData.forEach(function(e){t.innerHTML+=`
            <article class="experience-item">
                <h3>${e.title}</h3>

                <p>
                    <span class="date-label">${e.date}</span>
                    <strong>${e.company}</strong>
                </p>

                <p>${e.description}</p>
            </article>
        `})}renderExperience();