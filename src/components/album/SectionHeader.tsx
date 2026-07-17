import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "../../styles/colors";

interface Props {
  title: string;
  collected: number;
  total: number;
}

export default function SectionHeader({ title, collected, total }: Props) {
  const percent = total > 0 ? (collected / total) * 100 : 0;

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.counter}>
          {collected} / {total}
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${percent}%`,
            },
          ]}
        />
      </View>

      <Text style={styles.percent}>{Math.round(percent)}% Complete</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    paddingTop: 16,
    paddingBottom: 12,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
  },

  counter: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.secondaryText,
  },

  progressBackground: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.progressBackground,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 4,
    backgroundColor: colors.primary,
  },

  percent: {
    marginTop: 6,
    fontSize: 13,
    color: colors.secondaryText,
  },
});
