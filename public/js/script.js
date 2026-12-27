document.addEventListener("DOMContentLoaded", () => {
  const langBtn = document.getElementById("langToggle");
  const enText = langBtn?.querySelector(".en-text");
  const esText = langBtn?.querySelector(".es-text");

  let num1, num2, captchaAnswer;

  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const savedLang = urlLang || localStorage.getItem("site_language") || "en";
  if (savedLang === "es") {
    setLanguage("es");
  }

  function updateCaptchaLanguage() {
    const captchaLabel = document.getElementById("captchaLabel");
    const captchaInput = document.getElementById("captchaInput");
    if (captchaLabel && typeof captchaAnswer !== "undefined") {
      const isEs = document.body.classList.contains("lang-es-active");
      captchaLabel.innerHTML = isEs
        ? `Demuestra que eres humano: ${num1} + ${num2} = ?`
        : `Prove you are human: ${num1} + ${num2} = ?`;
      if (captchaInput) {
        captchaInput.placeholder = isEs ? "Resultado" : "Result";
      }
    }
  }

  function setLanguage(lang) {
    if (!langBtn) return;
    if (lang === "es") {
      document.body.classList.remove("lang-en-active");
      document.body.classList.add("lang-es-active");
      enText.classList.remove("active");
      esText.classList.add("active");
    } else {
      document.body.classList.remove("lang-es-active");
      document.body.classList.add("lang-en-active");
      esText.classList.remove("active");
      enText.classList.add("active");
    }
    localStorage.setItem("site_language", lang);
    updateCaptchaLanguage();
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      if (document.body.classList.contains("lang-en-active")) {
        setLanguage("es");
      } else {
        setLanguage("en");
      }
    });
  }

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const sideNav = document.querySelector(".side-nav");
  const navLinks = document.querySelectorAll(".side-nav a");

  if (mobileMenuBtn && sideNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = sideNav.classList.toggle("active");
      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        icon.className = isOpen ? "fas fa-times" : "fas fa-bars";
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
          sideNav.classList.remove("active");
          const icon = mobileMenuBtn.querySelector("i");
          if (icon) icon.className = "fas fa-bars";
        }
      });
    });
  }

  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });

  const contactForm = document.getElementById("contactForm");
  const captchaLabel = document.getElementById("captchaLabel");
  const captchaInput = document.getElementById("captchaInput");

  function generateCaptcha() {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    captchaAnswer = num1 + num2;
    updateCaptchaLanguage();
  }

  if (contactForm) {
    generateCaptcha();

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const honeypot = contactForm.querySelector('input[name="_honey"]');
      if (honeypot && honeypot.value !== "") {
        return;
      }

      if (parseInt(captchaInput.value) !== captchaAnswer) {
        const isEs = document.body.classList.contains("lang-es-active");
        alert(
          isEs
            ? "El resultado matemático es incorrecto."
            : "The math result is incorrect.",
        );
        generateCaptcha();
        captchaInput.value = "";
        return;
      }

      const btn = contactForm.querySelector("button");
      const originalHTML = btn.innerHTML;
      const isEs = document.body.classList.contains("lang-es-active");

      const name = contactForm.querySelector('input[name="name"]').value.trim();
      const email = contactForm.querySelector('input[name="email"]').value.trim();
      const message = contactForm
        .querySelector('textarea[name="message"]')
        .value.trim();

      btn.disabled = true;
      btn.innerHTML = isEs ? "Enviando..." : "Sending...";

      try {
        const response = await fetch(
          "https://formsubmit.co/ajax/tizianaamicarella.tag@gmail.com",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name,
              email,
              message,
              _replyto: email,
              _subject: `Contacto desde tizianaamica.com: ${name}`,
              _template: "table",
              _captcha: "false",
            }),
          },
        );
        const data = await response.json();
        if (!response.ok || String(data.success) !== "true") {
          throw new Error(data.message || "Send failed");
        }

        contactForm.reset();
        generateCaptcha();
        btn.innerHTML = isEs ? "¡Mensaje enviado!" : "Message sent!";
        btn.style.backgroundColor = "#10b981";
      } catch (error) {
        console.error(error);
        btn.innerHTML = isEs
          ? "No se pudo enviar. Escríbeme a tizianaamicarella.tag@gmail.com"
          : "Could not send. Email me at tizianaamicarella.tag@gmail.com";
        btn.style.backgroundColor = "#dc2626";
      } finally {
        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.backgroundColor = "";
          btn.disabled = false;
        }, 4000);
      }
    });
  }

  const cookieBanner = document.getElementById("cookieBanner");
  const acceptCookiesBtn = document.getElementById("acceptCookies");

  if (cookieBanner && acceptCookiesBtn) {
    if (!localStorage.getItem("cookies_accepted")) {
      setTimeout(() => {
        cookieBanner.classList.add("show");
      }, 1000);
    }

    acceptCookiesBtn.addEventListener("click", () => {
      localStorage.setItem("cookies_accepted", "true");
      cookieBanner.classList.remove("show");
    });
  }

  const backToTopBtn = document.getElementById("backToTop");

  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});