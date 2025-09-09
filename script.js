// Smooth scroll when clicking anchor links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});

// Animate skill bars when the section is visible

const skillBars = document.querySelectorAll(".progress-bar");

function animateSkills() {

  skillBars.forEach(bar => {

    let width = bar.getAttribute("class").split(" ")[1]; // html, css, js, python

    let finalWidth = getComputedStyle(bar).width;

    bar.style.width = "0";

    setTimeout(() => {

      bar.style.width = finalWidth;

    }, 300);

  });

}

window.addEventListener("scroll", () => {

  const skillsSection = document.getElementById("skills");

  const sectionTop = skillsSection.getBoundingClientRect().top;

  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight - 100) {

    animateSkills();

  }

});

// Fade-in effect for sections

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.style.opacity = "1";

      entry.target.style.transform = "translateY(0)";

    }

  });

}, { threshold: 0.2 });

sections.forEach(section => {

  section.style.opacity = "0";

  section.style.transform = "translateY(40px)";

  section.style.transition = "all 0.8s ease-out";

  observer.observe(section);

});