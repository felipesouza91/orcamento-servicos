import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    flex: 1,
  },

  listContainer: {
    paddingHorizontal: 20,
  },
  listContetStyle: {
    paddingBottom: 60,
  },
  emptyTextContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: theme.fontSize.md,
    lineHeight: theme.fontHeight.md,
    color: theme.colors["gray-700"],
    fontFamily: theme.fontFamily.bold,
  },
});
