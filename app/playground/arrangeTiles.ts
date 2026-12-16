import type { PlaygroundTile } from "@/content/playground";

function shuffle<T>(items: T[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function arrangeTiles(tiles: PlaygroundTile[]) {
  const videos = shuffle(tiles.filter((tile) => tile.video));
  const portraits = shuffle(tiles.filter((tile) => !tile.video && !tile.wide));
  const halves = tiles.filter((tile) => !tile.video && tile.wide).map((tile) => [tile]);
  const rows: PlaygroundTile[][] = [];
  const leftovers: PlaygroundTile[] = [];

  // Place wide videos first so their two columns stay together. Then cycle
  // through the remaining columns, starting on a randomly chosen side.
  videos.sort((a, b) => Number(b.wide ?? false) - Number(a.wide ?? false));
  let column = Math.random() < 0.5 ? 0 : 2;
  const startOnRight = Math.random() < 0.5;
  const featured = videos.map((video) => {
    const left = column < 2;
    const pair = [video];
    if (!video.wide) {
      const partner = portraits.pop();
      if (partner) pair.push(partner);
      if (column % 2 === (startOnRight ? 0 : 1)) pair.reverse();
    }
    column = (column + (video.wide ? 2 : 1)) % 4;
    return { left, pair };
  });

  // Each half of a desktop row is also a complete two-column mobile row.
  while (portraits.length >= 2) halves.push(portraits.splice(-2));
  shuffle(halves);
  for (const { left, pair } of featured) {
    if (pair.length === 1 && !pair[0].wide) {
      leftovers.push(...pair);
      continue;
    }
    const other = halves.pop();
    if (other) rows.push(left ? [...pair, ...other] : [...other, ...pair]);
    else halves.push(pair);
  }
  shuffle(rows);
  return [...rows.flat(), ...halves.flat(), ...portraits, ...leftovers];
}
