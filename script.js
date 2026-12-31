const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const roles = ["Aspiring Software Engineer", "IT Student", "Tech Enthusiast"];
const roleNode = document.getElementById("typed-role");
let roleIndex = 0, charIndex = roles[0].length, deleting = false;
function typeRole() {
  const current = roles[roleIndex];
  if (deleting) {
    charIndex--;
    roleNode.textContent = current.slice(0, charIndex);
  } else {
    charIndex++;
    roleNode.textContent = current.slice(0, charIndex);
  }
  let delay = deleting ? 42 : 75;
  if (!deleting && charIndex === current.length) {
    deleting = true; delay = 1400;
  } else if (deleting && charIndex === 0) {
    deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 350;
  }
  setTimeout(typeRole, delay);
}
setTimeout(typeRole, 1600);
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:keerthiibaskar2@gmail.com?subject=${subject}&body=${body}`;
});
