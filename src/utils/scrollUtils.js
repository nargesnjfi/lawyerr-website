// src/utils/scrollUtils.js

/**
 * Smoothly scrolls to a specific section on the page by its element ID.
 * Used in Navbar and other components that need scroll-based navigation.
 */

export const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};
