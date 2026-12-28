/**
 * The live UK price of one Pokémon card, as a picture that links to the card's page on whattrack.io.
 * No key, no cookies, no dependencies.
 */
const SITE = "https://whattrack.io";
const ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** The addresses and words of a badge: { image, link, alt, width, height } */
export function parts(card, { finish, grader, grade, name, theme } = {}) {
  const id = String(card ?? "").trim().toLowerCase();
  if (!ID.test(id)) throw new TypeError("card must be the id of a card: the long part of its address on whattrack.io");
  if ((grader || grade) && !(finish && grader && grade)) throw new TypeError("A graded price needs finish, grader and grade, for example holo, PSA and 10");
  const print = [finish, grader, grade].filter(Boolean).join("-").replace(/[^A-Za-z0-9_.]+/g, "-");
  const query = [print && `p=${print}`, theme === "light" && "theme=light"].filter(Boolean).join("&");
  return {
    image: `${SITE}/card/badge/${id}.svg${query && `?${query}`}`,
    link: `${SITE}/card/${id}`,
    alt: name ? `${name}: UK price on WhatTrack` : "UK card price on WhatTrack",
    width: 360,
    height: 80,
  };
}

/** The badge as HTML, for any page or template */
export function badge(card, options) {
  const p = parts(card, options);
  return `<a href="${p.link}" rel="nofollow"><img src="${escape(p.image)}" width="${p.width}" height="${p.height}" alt="${escape(p.alt)}" loading="lazy"></a>`;
}

/** The badge as Markdown, for a README or a forum */
export function badgeMarkdown(card, options) {
  const p = parts(card, options);
  return `[![${p.alt.replace(/[\\[\]]/g, "\\$&").replace(/\s+/g, " ")}](${p.image})](${p.link})`;
}

// <whattrack-price card="..." finish="holo"></whattrack-price>, only where there is a browser
if (typeof HTMLElement !== "undefined" && typeof customElements !== "undefined" && !customElements.get("whattrack-price")) {
  const names = ["card", "finish", "grader", "grade", "name", "theme"];
  customElements.define("whattrack-price", class extends HTMLElement {
    static observedAttributes = names;
    #waiting = false;
    connectedCallback() { this.#draw(); }
    attributeChangedCallback() { if (this.isConnected) this.#draw(); }
    #draw() {
      if (this.#waiting) return; // several attributes changed at once: draw once
      this.#waiting = true;
      queueMicrotask(() => {
        this.#waiting = false;
        const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
        const { card, ...options } = Object.fromEntries(names.map((n) => [n, this.getAttribute(n) || undefined]));
        try {
          const p = parts(card, options);
          const link = Object.assign(document.createElement("a"), { href: p.link, rel: "nofollow" });
          const image = Object.assign(document.createElement("img"), { loading: "lazy", width: p.width, height: p.height, alt: p.alt });
          image.style.cssText = "max-width:100%;height:auto;vertical-align:middle";
          image.src = p.image;
          link.append(image);
          root.replaceChildren(link);
        } catch (e) {
          root.replaceChildren();
          console.warn(`<whattrack-price>: ${e.message}`);
        }
      });
    }
  });
}
