// Central app config — routes, section anchors (nav), API base, and
// small copy bits. Single source of truth so Header's nav and the
// scroll-spy hook can't drift apart (same role config.js plays for
// sidebarNav/route-guards in the reference app).

const routes = {
  home: "/",
};

// Section anchors — single-page portfolio; "navigation" means
// scrolling to a section, not a route change.
const sections = [
  { key: "hero", label: "Home" },
  { key: "about", label: "About" },
  { key: "work", label: "Work" },
  { key: "projects", label: "Projects" },
  { key: "stack", label: "Stack" },
  { key: "contact", label: "Contact" },
];

const config = {
  routes,
  sections,
  // FormSubmit.co's AJAX endpoint — no backend of our own to host or
  // configure with SMTP creds, same approach the old static portfolio
  // used (https://formsubmit.co/harshalpawar242424@gmail.com).
  api: {
    contact: "https://formsubmit.co/ajax/harshalpawar242424@gmail.com",
  },

  siteName: "Harshal Pawar",
  resumeFile: "/resume/resume.pdf",
  themeStorageKey: "theme",

  copyrightText: `© ${new Date().getFullYear()}`,
};

export default config;
