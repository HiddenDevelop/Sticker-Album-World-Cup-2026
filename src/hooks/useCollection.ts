import { useCallback, useEffect, useState } from "react";

import {
  addSticker,
  loadCollection,
  removeSticker,
} from "../database/collection";

import { StickerCollection } from "../data/types";

export function useCollection() {
  const [collection, setCollection] = useState<StickerCollection>({});

  useEffect(() => {
    loadCollection().then(setCollection);
  }, []);

  const add = useCallback(async (id: string) => {
    const updated = await addSticker(id);
    setCollection(updated);
  }, []);
  const remove = useCallback(async (id: string) => {
    const updated = await removeSticker(id);
    setCollection(updated);
  }, []);

  return {
    collection,
    add,
    remove,
  };
}
