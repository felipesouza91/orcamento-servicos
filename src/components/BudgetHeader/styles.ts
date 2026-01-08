import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    marginTop: 54,
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 22,
    alignItems: "center",
    gap: 16,
    borderBottomColor: theme.colors["gray-200"],
    borderBottomWidth: 1,
  },
  title: {
    flex: 1,
    fontFamily: theme.fontFamily.bold,
    fontSize: theme.fontSize.md,
    lineHeight: theme.fontHeight.md,
    color: theme.colors["gray-700"],
    fontWeight: 700,
  },
});
