
/* Dynamic copyright year */
document.getElementById("year").textContent =
    new Date().getFullYear();

/* Portfolio welcome */
console.log("Welcome to Dharshini's Portfolio");

/* Scroll reveal animations */
const elements = document.querySelectorAll(
    ".card, .section h2, .subtitle"
);

elements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

elements.forEach(element => {
    observer.observe(element);
});

/* Navigation click */
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to:", link.textContent);
    });
});
