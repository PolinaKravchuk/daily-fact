import { pickFact, dailyOrder } from "./utils.js";

export function initFacts({ facts, initialCount }) {
  const factsEl = document.getElementById("facts");
  const moreBtn = document.getElementById("more-btn");
  const moreCount = document.getElementById("more-count");
  const ordered = dailyOrder(Object.keys(facts));
  let shown = 0;

  function renderNext(n = 1) {
    for (let i = 0; i < n && shown < ordered.length; i++) {
      const cat = ordered[shown++];
      const card = document.createElement("div");
      card.className = "card";
      const tag = document.createElement("span");
      tag.className = "cat";
      tag.textContent = cat;
      const p = document.createElement("p");
      p.className = "fact";
      p.textContent = pickFact(cat, facts[cat]);
      card.appendChild(tag);
      card.appendChild(p);
      factsEl.appendChild(card);
    }
    updateMoreBtn();
  }

  function updateMoreBtn() {
    const remaining = ordered.length - shown;
    if (remaining <= 0) {
      moreBtn.hidden = true;
    } else {
      moreBtn.hidden = false;
      moreCount.textContent = ` · ${remaining} left`;
    }
  }

  moreBtn.addEventListener("click", () => renderNext(1));
  renderNext(initialCount);
}
