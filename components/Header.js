import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, font } from "../theme";

export default function Header({ name = "Alex" }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.greeting}>Good morning 👋</Text>
        <Text style={styles.name}>{name}</Text>
      </View>

      <View style={styles.avatar}>
        <Ionicons name="person" size={22} color={colors.primary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: font.greeting,
    color: colors.textMuted,
  },
  name: {
    fontSize: font.name,
    fontWeight: "700",
    color: colors.textDark,
    marginTop: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
});
