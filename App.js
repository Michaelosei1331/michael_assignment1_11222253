import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
} from "react-native";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryCard from "./components/CategoryCard";
import TaskCard from "./components/TaskCard";
import { categories, tasks } from "./data/data";
import { colors, spacing, font } from "./theme";

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Header name="Alex" />
        <SearchBar />

        {/* ---------- Categories section ---------- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <Text style={styles.sectionLink}>See all</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryRow}
          contentContainerStyle={{ paddingRight: spacing.lg }}
        >
          {categories.map((item) => (
            <CategoryCard key={item.id} {...item} />
          ))}
        </ScrollView>

        {/* ---------- Ongoing Task section ---------- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Ongoing Task</Text>
          <Text style={styles.sectionLink}>See all</Text>
        </View>

        {tasks.map((item) => (
          <TaskCard key={item.id} {...item} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: font.section,
    fontWeight: "700",
    color: colors.textDark,
  },
  sectionLink: {
    fontSize: font.small,
    color: colors.primary,
    fontWeight: "600",
  },
  categoryRow: {
    marginBottom: spacing.lg,
  },
});
