import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Sticker } from "../../types/sticker";

interface Props {
  sticker: Sticker;
  owned: number;
  onAdd: () => void;
  onRemove: () => void;
}

function StickerButton({ sticker, owned, onAdd, onRemove }: Props) {
  return (
    <Pressable
      style={[styles.container, owned > 0 && styles.owned]}
      onPress={onAdd}
      onLongPress={onRemove}
      delayLongPress={350}
    >
      <Text style={styles.number}>{sticker.id}</Text>

      {owned > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>×{owned}</Text>
        </View>
      )}
    </Pressable>
  );
}
export default React.memo(StickerButton);
const styles = StyleSheet.create({
  container: {
    width: 62,
    height: 78,

    margin: 4,
    padding: 15,
    borderWidth: 1,
    borderColor: "#999",

    borderRadius: 8,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#fff",
  },

  owned: {
    borderColor: "#1F8A3D",
    backgroundColor: "#EAF8EE",
  },

  number: {
    textAlign: "center",
    fontSize: 12,
    fontWeight: "700",
  },

  badge: {
    position: "absolute",
    bottom: 5,
  },

  badgeText: {
    fontSize: 12,
    color: "#1F8A3D",
    fontWeight: "600",
  },
});
