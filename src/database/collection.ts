import AsyncStorage from "@react-native-async-storage/async-storage";
import { StickerCollection } from "../data/types";

const KEY = "collection";

export async function loadCollection(): Promise<StickerCollection> {
  const data = await AsyncStorage.getItem(KEY);

  return data ? JSON.parse(data) : {};
}

export async function saveCollection(
  collection: StickerCollection,
): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(collection));
}

export async function addSticker(id: string): Promise<StickerCollection> {
  const collection = await loadCollection();

  collection[id] = (collection[id] ?? 0) + 1;

  await saveCollection(collection);

  return collection;
}

export async function removeSticker(id: string): Promise<StickerCollection> {
  const collection = await loadCollection();

  collection[id] = Math.max((collection[id] ?? 0) - 1, 0);

  await saveCollection(collection);

  return collection;
}
