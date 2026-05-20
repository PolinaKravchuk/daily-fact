export async function loadNews({ source, feedUrl, proxyUrl, limit }) {
  const newsEl = document.getElementById("news");
  try {
    const url = `${proxyUrl}?rss_url=${encodeURIComponent(feedUrl)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!data.items || !data.items.length) throw new Error("No items");
    const items = data.items.slice(0, limit);
    newsEl.innerHTML = "";
    for (const item of items) {
      const a = document.createElement("a");
      a.className = "news-item";
      a.href = item.link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const title = document.createElement("div");
      title.className = "news-title";
      title.textContent = item.title;

      const meta = document.createElement("div");
      meta.className = "news-meta";
      const date = new Date(item.pubDate);
      meta.textContent = `${source} · ${date.toLocaleDateString(undefined, {
        month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
      })}`;

      a.appendChild(title);
      a.appendChild(meta);
      newsEl.appendChild(a);
    }
  } catch (err) {
    newsEl.innerHTML = `<div class="news-error">Couldn't load news (${err.message}). Check your connection and refresh.</div>`;
  }
}
