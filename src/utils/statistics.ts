import { Sticker } from "../types/sticker";

export function getAlbumStats(
  stickers: Sticker[],
  collection: Record<string, number>,
) {
  const collected = stickers.filter((s) => (collection[s.id] ?? 0) > 0).length;

  const duplicates = Object.values(collection).reduce(
    (sum, count) => sum + Math.max(0, count - 1),
    0,
  );

  return {
    collected,
    duplicates,
    missing: stickers.length - collected,
    total: stickers.length,
  };
}
