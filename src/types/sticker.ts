export interface Sticker {
  id: string;
  number: number;
  sectionId: string;
  name: string;
  image: string;
}

export interface Section {
  id: string;
  name: string;
  color: string;
}

export type StickerCollection = Record<string, number>;
