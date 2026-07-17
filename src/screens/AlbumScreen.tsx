import React, { useMemo } from "react";

import { SectionList, StyleSheet, View } from "react-native";

import AlbumHeader from "../components/album/AlbumHeader";
import SectionHeader from "../components/album/SectionHeader";
import StickerRow from "../components/album/StickerRow";

import { sections } from "../data/sections";
import { stickers } from "../data/stickers";

import { useCollection } from "../hooks/useCollection";

import { groupBySection } from "../utils/groupBySection";
import { getAlbumStats } from "../utils/statistics";

import { colors } from "../styles/colors";

export default function AlbumScreen() {
  const { collection, add, remove } = useCollection();

  const albumStats = useMemo(
    () => getAlbumStats(stickers, collection),
    [collection],
  );
  const albumSections = useMemo(() => groupBySection(stickers, sections), []);

  return (
    <View style={{ flex: 1 }}>
      <SectionList
        sections={albumSections}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews
        stickySectionHeadersEnabled={false}
        keyExtractor={(_, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <AlbumHeader
            collected={albumStats.collected}
            total={albumStats.total}
          />
        }
        renderSectionHeader={({ section }) => {
          const sectionStickers = section.data.flat();

          const collected = sectionStickers.filter(
            (sticker) => (collection[sticker.id] ?? 0) > 0,
          ).length;

          return (
            <SectionHeader
              title={section.title}
              collected={collected}
              total={sectionStickers.length}
            />
          );
        }}
        renderItem={({ item }) => (
          <StickerRow
            stickers={item}
            collection={collection}
            add={add}
            remove={remove}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
});
