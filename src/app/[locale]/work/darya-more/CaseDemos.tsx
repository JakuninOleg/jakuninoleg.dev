"use client";

import Image from "next/image";
import { useState } from "react";
import type { DaryaCopy } from "@/content/darya-more-case";
import styles from "./case.module.css";

const assets = "/projects/darya-more";

type MenuLabels = Pick<DaryaCopy, "compare" | "before" | "after" | "beforeAlt" | "afterAlt">;

export function MenuComparison({ labels }: { labels: MenuLabels }) {
  const [version, setVersion] = useState<"before" | "after">("after");
  const description = version === "after" ? labels.afterAlt : labels.beforeAlt;

  return (
    <div className={styles.comparison}>
      <div className={styles.switcher} role="group" aria-label={labels.compare}>
        {(["before", "after"] as const).map((id) => (
          <button type="button" key={id} onClick={() => setVersion(id)}
            aria-controls="menu-example" aria-pressed={version === id}>
            {labels[id]}
          </button>
        ))}
      </div>
      <div className={styles.menuShot} id="menu-example" aria-live="polite">
        <picture>
          <source media="(max-width: 650px)" srcSet={assets + "/" + version + "-mobile.webp"} width={375} height={351} />
          <Image
            src={assets + "/" + version + ".webp"}
            width={1425} height={425} alt={description}
            sizes="(max-width: 1300px) 94vw, 1180px"
          />
        </picture>
      </div>
    </div>
  );
}

export function CardExercise({ cards, label }: { cards: DaryaCopy["cards"]; label: string }) {
  const [selected, setSelected] = useState(1);
  const card = cards[selected];

  return (
    <div className={styles.deck}>
      <div role="group" aria-label={label} className={styles.options}>
        {cards.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={index === selected}
            aria-controls="card-prompt" onClick={() => setSelected(index)}>
            <Image src={assets + "/" + item.id + ".webp"} alt={item.alt}
              width={item.id === "pressed" ? 720 : 420} height={item.id === "pressed" ? 480 : 630}
              sizes="(max-width: 760px) 27vw, 180px"
            />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <div className={styles.prompt} id="card-prompt" aria-live="polite" aria-atomic="true">
        <h3>{card.prompt}</h3>
        <p>{card.detail}</p>
      </div>
    </div>
  );
}
