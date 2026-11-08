/**
 * Smooth-scrolls to a section by id. Shared by Header's nav links,
 * HeroSection's CTAs and the mobile drawer, so there's one definition
 * of "how navigating to a section works" instead of each caller
 * reimplementing scrollIntoView.
 */
export const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

/**
 * Basic email shape check for the contact form, kept here rather than
 * inline in ContactSection so form validation logic lives in one
 * place alongside other small pure helpers.
 */
export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
