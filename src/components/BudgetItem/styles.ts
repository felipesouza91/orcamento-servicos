import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    height: 104,
    maxHeight: 104,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    padding: 16,
    backgroundColor: theme.colors["gray-100"],
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: theme.colors["gray-200"],
    borderRadius: 10,
    marginBottom: 8,
  },
  descriptionContainer: {
    flex: 1,
    gap: 8,
    justifyContent: "space-between",
  },
  title: {
    fontFamily: theme.fontFamily.bold,
    fontSize: theme.fontSize.md,
    lineHeight: theme.fontHeight.md,
    color: theme.colors["gray-700"],
    fontWeight: 700,
    flex: 1,
  },
  companyName: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.sm,
    lineHeight: theme.fontHeight.sm,
    color: theme.colors["gray-600"],
    fontWeight: 400,
  },
  amountContainer: {
    position: "relative",
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 4,
    alignSelf: "flex-end",
  },
  ammoutPrev: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    color: theme.colors["gray-700"],
    fontWeight: 400,
  },
  amount: {
    fontFamily: theme.fontFamily.bold,
    fontSize: theme.fontSize.md,
    lineHeight: theme.fontHeight.md,
    color: theme.colors["gray-700"],
    fontWeight: 700,
  },
  badgeWrapper: {
    position: "absolute",
    right: 8,
    top: 8,
  },
});
