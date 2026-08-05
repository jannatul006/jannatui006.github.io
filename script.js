/* =========================
   PAGE LOAD
========================= */

window.addEventListener("load", () => {
    window.scrollTo(0, 0);
});


/* =========================
   TYPING ANIMATION
========================= */

const text = [
    "Student",
    "Programmer",
    "Aspiring Developer",
    "Problem Solver"
];

let index = 0;
let char = 0;

const typing = document.getElementById("typing");

function type() {

    if (char < text[index].length) {

        typing.innerHTML += text[index].charAt(char);

        char++;

        setTimeout(type, 120);

    } else {

        setTimeout(erase, 1500);

    }
}

function erase() {

    if (char > 0) {

        typing.innerHTML =
            text[index].substring(0, char - 1);

        char--;

        setTimeout(erase, 60);

    } else {

        index++;

        if (index >= text.length) {
            index = 0;
        }

        setTimeout(type, 300);
    }
}

type();


/* =========================
   ACTIVE NAVBAR
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
    ".section, .project-card, .contact-item"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});


/* =========================
   BACK TO TOP BUTTON
========================= */

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.classList.add("top-button");

document.body.appendChild(topButton);


window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topButton.classList.add("show-top");

    } else {

        topButton.classList.remove("show-top");

    }

});


topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   FOOTER YEAR
========================= */

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}