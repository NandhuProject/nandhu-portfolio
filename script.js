// Typing Animation

const words = [
    "Java Developer",
    "Problem Solver",
    "Tech Enthusiast",
    "Backend Builder"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
    currentWord = words[i];
    let display = document.getElementById("typing");

    if (isDeleting) {
        display.textContent = currentWord.substring(0, j--);
    } else {
        display.textContent = currentWord.substring(0, j++);
    }

    if (!isDeleting && j === currentWord.length + 1) {
        isDeleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % words.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}

type();
// Scroll Reveal

const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {
    cards.forEach(card => {
        const rect = card.getBoundingClientRect().top;
        if(rect < window.innerHeight - 100){
            card.style.opacity = 1;
            card.style.transform = "translateY(0)";
        }
    });
});

// Theme Toggle

document.getElementById("toggle").onclick = () => {
    document.body.classList.toggle("light");
}
//loader
window.onload = () => {
    document.getElementById("loader").style.display="none"
}
// Scroll Progress

window.onscroll = () => {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("progress").style.width = scrolled + "%";
}
// Cursor Glow

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e=>{
    cursor.style.top = e.clientY + "px";
    cursor.style.left = e.clientX + "px";
});

// Contact Form Prevent Reload

document.querySelector(".contact-form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Message sent successfully 🚀");
});