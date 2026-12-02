import { createSignal, onSettled } from "solid-js";
import styles from "./ScrollToTop.module.css";

// Shown once the visitor is well down the page (1.5 screens), so it rarely covers
// content near the top. CSS scroll timeline where supported (ScrollToTop.module.css);
// elsewhere a passive scroll handler toggles .visible.
export default function ScrollToTop() {
  const [visible, setVisible] = createSignal(false);

  onSettled(() => {
    if (CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)")) return;
    const handleScroll = () => setVisible(window.scrollY > window.innerHeight * 1.5);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  });

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // The button hides at the top; hand keyboard focus to the page content so it isn't lost.
    const main = document.getElementById("content");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    }
  };

  return (
    <button
      class={`${styles.scrollToTop} ${visible() ? styles.visible : ""}`}
      onClick={scrollToTop}
      type="button"
      aria-label="Przewiń do góry"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="16" viewBox="57 35.171 26 16.043" aria-hidden="true">
        <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" transform="rotate(180 70 43.193)" />
      </svg>
    </button>
  );
}
