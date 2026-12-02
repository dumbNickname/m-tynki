import { createSignal, onSettled, Show } from "solid-js";
import NavLink from "~/components/NavLink";
import styles from "./CookieBanner.module.css";

const COOKIE_KEY = "mtynk_cookies_accepted";

export default function CookieBanner() {
  const [visible, setVisible] = createSignal(false);

  onSettled(() => {
    if (!localStorage.getItem(COOKIE_KEY)) {
      setVisible(true);
    }
  });

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, "1");
    setVisible(false);
  };

  return (
    <Show when={visible()}>
      <div class={styles.banner} role="region" aria-label="Informacja o prywatności">
        <div class={styles.inner}>
          <p class={styles.text}>
            Nie używamy cookies ani narzędzi śledzących. O mapie Google piszemy w{" "}
            <NavLink href="/polityka-prywatnosci">polityce prywatności</NavLink>.
          </p>
          <button class={styles.accept} onClick={accept}>
            Rozumiem
          </button>
        </div>
      </div>
    </Show>
  );
}
