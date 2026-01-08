import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    marginTop: 54,
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    gap: 16,
    borderBottomColor: theme.colors["gray-200"],
    borderBottomWidth: 1,
  },
  textContainer: { flex: 1, gap: 2 },
  title: {
    fontFamily: theme.fontFamily.bold,
    fontSize: theme.fontSize.lg,
    color: theme.colors["purple-base"],
    lineHeight: theme.fontHeight.lg,
    fontWeight: 700,
  },
  subtitle: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.sm,
    color: theme.colors["gray-500"],
    lineHeight: theme.fontHeight.sm,
    fontWeight: 400,
  },
});
