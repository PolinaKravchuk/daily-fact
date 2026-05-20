import { loadJSON } from "./utils.js";
import { initFacts } from "./facts.js";
import { loadNews } from "./news.js";

document.getElementById("date").textContent = new Date().toLocaleDateString(undefined, {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
});

const [config, facts] = await Promise.all([
  loadJSON("./data/config.json"),
  loadJSON("./data/facts.json")
]);

initFacts({ facts, initialCount: config.initialCount });
loadNews(config.news);
