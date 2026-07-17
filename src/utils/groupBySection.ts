import { Section, Sticker } from "../data/types";
import { chunkArray } from "./chunkArray";

export function groupBySection(stickers: Sticker[], sections: Section[]) {
  return sections.map((section) => {
    const sectionStickers = stickers.filter(
      (sticker) => sticker.sectionId === section.id,
    );

    return {
      title: section.name,
      color: section.color,
      data: chunkArray(sectionStickers, 5),
    };
  });
}
