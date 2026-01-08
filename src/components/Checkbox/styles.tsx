import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: theme.colors["gray-400"],
    borderStyle: "solid",
    borderRadius: 6,
  },
  selectIconContainer: {
    backgroundColor: theme.colors["purple-base"],
  },
  title: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.md,
    lineHeight: theme.fontHeight.md,
    color: theme.colors["gray-600"],
  },
});
