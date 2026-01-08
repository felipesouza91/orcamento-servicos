import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: theme.colors["gray-200"],
    overflow: "hidden",
  },
  headerContainer: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors["gray-200"],
    borderStyle: "solid",
  },
  icon: {
    color: theme.colors["purple-base"],
  },
  title: {
    fontSize: theme.fontSize.xs,
    fontFamily: theme.fontFamily.base,
    color: theme.colors["gray-500"],
    lineHeight: theme.fontHeight.xs,
  },
  body: {
    padding: 20,
  },
});
