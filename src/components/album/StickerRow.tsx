import React from "react";
import { StyleSheet, View } from "react-native";

import { Sticker, StickerCollection } from "../../data/types";
import StickerButton from "./StickerButton";

interface Props {
  stickers: Sticker[];
  collection: StickerCollection;
  add: (id: string) => void;
  remove: (id: string) => void;
}

function StickerRow({ stickers, collection, add, remove }: Props) {
  return (
    <View style={styles.row}>
      {stickers.map((sticker) => (
        <StickerButton
          key={sticker.id}
          sticker={sticker}
          owned={collection[sticker.id] ?? 0}
          onAdd={() => add(sticker.id)}
          onRemove={() => remove(sticker.id)}
        />
      ))}
    </View>
  );
}
export default React.memo(StickerRow);
const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    marginBottom: 8,
  },
});
