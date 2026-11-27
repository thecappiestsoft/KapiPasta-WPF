// EN names of chapters in the three themes (table in content/pl/z_order.js). Loaded last, so it overrides older EN files.
for (const id in TR.names) {
  const t = TR.names[id], c = TR.ch[id] || (TR.ch[id] = {}); const name = Object.assign({}, c.name || {});
  for (const k in t) name[k] = t[k][2]; c.name = name;
}
