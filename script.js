
// Mobile navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");

    menuBtn.textContent =
        navLinks.classList.contains("show") ? "✕" : "☰";
});

// Close navigation after clicking a link

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});

// Print or save resume as PDF

const printBtn = document.getElementById("printBtn");

printBtn.addEventListener("click", function() {
    window.print();
});

// Copy email address

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", async function() {

    const email = "Pavanraj05@gmail.com";

    try {
        await navigator.clipboard.writeText(email);
        document.getElementById("message").textContent =
            "Email copied successfully!";
    } catch (error) {
        document.getElementById("message").textContent =
            "Please copy manually: " + email;
    }
});

// Display current year

document.getElementById("year").textContent =
    new Date().getFullYear();
