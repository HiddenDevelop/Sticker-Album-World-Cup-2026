import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../styles/colors";

interface Props {
  collected: number;
  total: number;
}

export default function AlbumHeader({ collected, total }: Props) {
  const percent = Math.round((collected / total) * 100);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FIFA World Cup 2026</Text>

      <Text style={styles.subtitle}>
        {collected} / {total} collected
      </Text>

      <View style={styles.progress}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>

      <Text>{percent}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: colors.card,
    marginBottom: 16,
    borderRadius: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 6,
    color: colors.secondaryText,
  },

  progress: {
    marginVertical: 12,
    height: 10,
    backgroundColor: colors.progressBackground,
    borderRadius: 5,
    overflow: "hidden",
  },

  fill: {
    flex: 1,
    backgroundColor: colors.primary,
  },
});
