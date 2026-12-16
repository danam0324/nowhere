/* =========================================
   YOO JOONGYEOL | ONE PAGE INTERACTIONS
   ========================================= */
(() => {
  "use strict";

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const navLinks = document.querySelectorAll(".primary-nav a");
  const topButton = document.getElementById("top-button");
  const detailButtons = document.querySelectorAll(".detail-toggle");
  const contactForm = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  // Mobile navigation
  function closeMenu() {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "메뉴 열기" : "메뉴 닫기");
      nav.classList.toggle("open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    navLinks.forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // TOP button visibility and smooth scroll
  const updateTopButton = () => {
    if (topButton) topButton.classList.toggle("visible", window.scrollY > 420);
  };
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();

  if (topButton) {
    topButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  }

  // Expandable session details
  detailButtons.forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".session-card");
      const isOpen = card.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
      button.innerHTML = isOpen
        ? '상세 내용 접기 <span aria-hidden="true">－</span>'
        : '상세 내용 보기 <span aria-hidden="true">＋</span>';
    });
  });

  // Reveal sections on scroll
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Highlight active navigation section
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Current year and Korea-local monthly label (course dates remain subject to institution confirmation)
  const yearNode = document.getElementById("year");
  const monthLabel = document.getElementById("month-label");
  const kstNow = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
  if (yearNode) yearNode.textContent = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Seoul" }).format(new Date());
  if (monthLabel) monthLabel.textContent = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "2-digit", timeZone: "Asia/Seoul" }).format(new Date()).replace(". ", ".").replace(/\.$/, "");

  // Front-end inquiry validation. Connect a real email/backend before publishing.
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      const data = new FormData(contactForm);
      const inquiry = [
        "강의 문의",
        `기관명: ${data.get("organization") || "-"}`,
        `담당자: ${data.get("name") || "-"}`,
        `연락처: ${data.get("phone") || "-"}`,
        `희망 분야: ${data.get("topic") || "-"}`,
        `문의 내용: ${data.get("message") || "-"}`
      ].join("\n");

      if (feedback) {
        feedback.textContent = "입력하신 내용이 확인되었습니다. 실제 문의 접수를 위해서는 운영자의 이메일 또는 문의 시스템 연결이 필요합니다.";
      }

      // No recipient address has been supplied. Do not send or discard data silently.
      const preview = window.confirm("작성하신 문의 내용을 확인하시겠습니까?");
      if (preview) window.alert(inquiry);
    });
  }
})();
