import { useEffect, type RefObject } from "react";

// Native scroll animation, adapted from the supplied Noma-Stays reference.
// Layout and links stay usable without JavaScript and with reduced motion.
export function useLandingMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const journey = node.querySelector<HTMLElement>(".landing-journey")!;
    const hero = node.querySelector<HTMLElement>(".landing-hero")!;
    const deck = node.querySelector<HTMLElement>(".landing-destinations")!;
    const catalog = node.querySelector<HTMLElement>(".landing-catalog")!;
    const story = node.querySelector<HTMLElement>(".landing-story")!;
    const storyFrame = node.querySelector<HTMLElement>(".landing-story-frame")!;
    const footer = node.querySelector<HTMLElement>("footer")!;
    const signature = node.querySelector<HTMLElement>(".landing-signature")!;
    let frame = 0;
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const smooth = (n: number) => {
      const p = clamp(n);
      return p * p * (3 - 2 * p);
    };
    const draw = () => {
      frame = 0;
      if (media.matches) {
        node.classList.remove("landing-motion");
        hero.inert = deck.inert = false;
        signature.querySelectorAll<HTMLElement>("span").forEach((letter) => {
          letter.style.removeProperty("transform");
          letter.style.removeProperty("opacity");
        });
        return;
      }
      const vh = innerHeight;
      const rect = journey.getBoundingClientRect();
      const progress = clamp(-rect.top / Math.max(1, rect.height - vh));
      node.style.setProperty("--fold", String(smooth(progress / 0.8)));
      node.style.setProperty(
        "--hero-fade",
        String(1 - smooth((progress - 0.57) / 0.24)),
      );
      node.style.setProperty(
        "--front-fade",
        String(1 - smooth(progress / 0.34)),
      );
      node.style.setProperty(
        "--spread",
        String(smooth((progress - 0.25) / 0.68)),
      );
      const catalogTop = catalog.getBoundingClientRect().top / vh;
      const sceneTop = story.getBoundingClientRect().top / vh;
      const footerTop = footer.getBoundingClientRect().top / vh;
      const mark = signature.getBoundingClientRect();
      catalog.style.setProperty(
        "--bow",
        `${(1 - smooth((1 - catalogTop) / 0.63)) * Math.min(130, innerWidth * 0.12)}px`,
      );
      catalog.style.setProperty(
        "--finder-lift",
        String(smooth((1 - catalogTop) / 0.48)),
      );
      const unfold = smooth((0.7 - sceneTop) / 0.86);
      const radius = Math.min(innerWidth, vh) * 0.105;
      storyFrame.style.setProperty(
        "--scene-radius",
        `${radius + (Math.hypot(innerWidth / 2, vh * 0.6) - radius) * unfold}px`,
      );
      storyFrame.style.setProperty("--scene-center", `${20 + 30 * unfold}%`);
      storyFrame.style.setProperty(
        "--scene-scale",
        String(1.28 - 0.28 * unfold),
      );
      storyFrame.style.setProperty(
        "--scene-copy",
        String(smooth((0.22 - sceneTop) / 0.42)),
      );
      storyFrame.style.setProperty(
        "--ribbon-fade",
        String(1 - smooth((unfold - 0.48) / 0.48)),
      );
      storyFrame.style.setProperty(
        "--ribbon-shift",
        `${-clamp((1 - sceneTop) * 0.8) * 74}%`,
      );
      footer.style.setProperty(
        "--bow",
        `${(1 - smooth((1 - footerTop) / 0.84)) * Math.min(130, innerWidth * 0.12)}px`,
      );
      const remaining = Math.max(
        1,
        Math.min(
          vh * 0.65,
          document.documentElement.scrollHeight - scrollY - mark.top,
        ),
      );
      signature.querySelectorAll<HTMLElement>("span").forEach((letter, i) => {
        const rise = smooth(
          (clamp((vh - mark.top) / remaining) - i * 0.025) / 0.7,
        );
        letter.style.transform = `translateY(${(1 - rise) * mark.height * 0.56}px) rotate(${(1 - rise) * (i - 4) * 3}deg)`;
        letter.style.opacity = String(rise);
      });
      node.querySelectorAll<HTMLElement>(".property-card").forEach((card) => {
        const bounds = card.getBoundingClientRect();
        if (bounds.bottom < -50 || bounds.top > vh + 100) return;
        card.style.setProperty(
          "--tile-inset",
          `${(1 - smooth((1.04 - bounds.top / vh) / 0.49)) * 11}%`,
        );
        card.style.setProperty(
          "--tile-drift",
          `${(clamp((vh - bounds.top) / (vh + bounds.height)) - 0.5) * 10}%`,
        );
      });
      hero.inert = progress > 0.4;
      deck.inert = progress < 0.6;
      node.classList.add("landing-motion");
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("landing-shown");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    node
      .querySelectorAll(".reveal, .property-card")
      .forEach((el) => observer.observe(el));
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    media.addEventListener("change", queue);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      media.removeEventListener("change", queue);
      hero.inert = deck.inert = false;
    };
  }, [root]);
}
