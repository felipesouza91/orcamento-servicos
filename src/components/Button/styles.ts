import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    height: 48,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors["purple-base"],
    borderRadius: 34,
    padding: 12,
    gap: 4,
  },
  secondaryContainer: {
    backgroundColor: theme.colors["gray-100"],
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: theme.colors["gray-300"],
  },
  icon: {
    color: theme.colors.white,
  },
  secondaryIcon: {
    color: theme.colors["purple-base"],
  },
  dangerIcon: {
    color: theme.colors["danger-base"],
  },
  title: {
    color: theme.colors.white,
    fontSize: theme.fontSize.sm,
    lineHeight: theme.fontHeight.sm,
    fontFamily: theme.fontFamily.bold,
    fontWeight: 700,
  },
  secondaryTitle: { color: theme.colors["purple-base"] },
  dangerTitle: { color: theme.colors["danger-base"] },
});
