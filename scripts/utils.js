export function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function pickFact(category, list) {
  return list[hash(todayKey() + "|" + category) % list.length];
}

export function dailyOrder(categories) {
  const seed = todayKey();
  return categories
    .map((c, i) => ({ c, k: hash(seed + "::" + c + "::" + i) }))
    .sort((a, b) => a.k - b.k)
    .map(x => x.c);
}

export async function loadJSON(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load ${path}: HTTP ${res.status}`);
  return res.json();
}
