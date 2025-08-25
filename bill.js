document.addEventListener("DOMContentLoaded", () => {
  // Smooth Scrolling for Navigation
  document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });

      // Remove active class from all links
      document.querySelectorAll("nav a").forEach((link) => {
        link.classList.remove("active");
      });
      // Add active class to the clicked link
      this.classList.add("active");
    });
  });

  // Highlight active navigation link on scroll
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav .nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 100) {
        // Adjust offset as needed
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.href.includes(current)) {
        link.classList.add("active");
      }
    });
  });

  // Dark Mode Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");
  const body = document.body;

  // Check for saved theme in localStorage
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    body.classList.add(savedTheme);
  } else if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    // Default to dark mode if system preference is dark
    body.classList.add("dark-theme");
  } else {
    body.classList.add("dark-theme"); // Default to dark theme if no preference
  }

  themeToggleBtn.addEventListener("click", () => {
    if (body.classList.contains("dark-theme")) {
      body.classList.remove("dark-theme");
      body.classList.add("light-theme");
      localStorage.setItem("theme", "light-theme");
    } else {
      body.classList.remove("light-theme");
      body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark-theme");
    }
  });

  // Simple Scroll Reveal Animation (using Intersection Observer API)
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, observerOptions);

  // Apply animation classes to elements you want to animate on scroll
  document
    .querySelectorAll(
      ".about-grid, .portfolio-item, .skill-item, .contact-form"
    )
    .forEach((el) => {
      el.classList.add("scroll-animate"); // Add a base class for styling animations
      observer.observe(el);
    });

  // Add CSS for .scroll-animate and .animate-in in your style.css
  // .scroll-animate { opacity: 0; transform: translateY(50px); transition: opacity 0.6s ease-out, transform 0.6s ease-out; }
  // .scroll-animate.animate-in { opacity: 1; transform: translateY(0); }

  // Dynamic typing effect for tagline (optional, requires a library or more complex JS)
  // For a real project, consider using a library like Typed.js for this.
  // Example (manual, very basic):
  const taglineElement = document.querySelector(".hero-section .tagline");
  if (taglineElement) {
    const text = taglineElement.textContent;
    taglineElement.textContent = ""; // Clear content
    let i = 0;
    const typingSpeed = 50; // milliseconds per character

    function typeWriter() {
      if (i < text.length) {
        taglineElement.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, typingSpeed);
      }
    }
    // Start typing after initial fade-in animation
    setTimeout(typeWriter, 1500); // Adjust delay to sync with CSS animation
  }
});
