/* ===============================
   ADVANCED PORTFOLIO ANIMATION ENGINE
================================= */

/* Typing Effect */
const typingElement = document.querySelector(".typing");
const roles = [
    "Software Engineer",
    "AI Researcher",
    "Full Stack Developer",
    "Generative AI Engineer",
    "Data Scientist"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const current = roles[roleIndex];

    if (isDeleting) {
        typingElement.textContent = current.substring(0, charIndex--);
    } else {
        typingElement.textContent = current.substring(0, charIndex++);
    }

    let speed = isDeleting ? 60 : 100;

    if (!isDeleting && charIndex === current.length) {
        speed = 1200;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, speed);
}
typeEffect();

/* ===============================
   Intersection Observer Reveal
================================= */

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".section, .card, .skill-box").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
});

/* ===============================
   Scroll Progress Bar
================================= */

const progressBar = document.createElement("div");
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "4px";
progressBar.style.background = "#55e6a5";
progressBar.style.zIndex = "2000";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = (window.pageYOffset / scrollTotal) * 100;
    progressBar.style.width = scrollProgress + "%";
});

/* ===============================
   Mouse Follow Glow
================================= */

const glow = document.createElement("div");
glow.style.position = "fixed";
glow.style.width = "200px";
glow.style.height = "200px";
glow.style.background = "radial-gradient(circle, rgba(85,230,165,0.08) 0%, transparent 60%)";
glow.style.pointerEvents = "none";
glow.style.borderRadius = "50%";
glow.style.zIndex = "-1";
glow.style.transform = "translate(-50%, -50%)";
document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

/* ===============================
   Parallax Hero
================================= */

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {
    let offset = window.pageYOffset;
    hero.style.transform = `translateY(${offset * 0.2}px)`;
});

/* ===============================
   Magnetic Buttons
================================= */

document.querySelectorAll(".btn-primary, .btn-outline").forEach(button => {
    button.addEventListener("mousemove", (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "translate(0,0)";
    });
});

/* ===============================
   3D Tilt Image Effect
================================= */

const imageFrame = document.querySelector(".image-frame");

imageFrame.addEventListener("mousemove", (e) => {
    const rect = imageFrame.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y / rect.height - 0.5) * 20;
    const rotateY = (x / rect.width - 0.5) * -20;

    imageFrame.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

imageFrame.addEventListener("mouseleave", () => {
    imageFrame.style.transform = "rotateX(0) rotateY(0)";
});

/* ===============================
   Active Navbar Highlight
================================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
/* Neural Network Background */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let nodes = [];

for (let i = 0; i < 70; i++) {
    nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: (Math.random() - 0.5) * 0.7,
        dy: (Math.random() - 0.5) * 0.7
    });
}
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    nodes.forEach(node => {
        node.x += node.dx;
        node.y += node.dy;

        if (node.x < 0 || node.x > canvas.width) node.dx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.dy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#55e6a5";
        ctx.fill();
    });

    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            let dx = nodes[i].x - nodes[j].x;
            let dy = nodes[i].y - nodes[j].y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {
                ctx.beginPath();
                ctx.moveTo(nodes[i].x, nodes[i].y);
                ctx.lineTo(nodes[j].x, nodes[j].y);
                ctx.strokeStyle = "rgba(85,230,165,0.1)";
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(animate);
}

animate();