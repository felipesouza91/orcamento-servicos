import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 21,
  },
  sectionContainer: {
    flex: 1,
    gap: 2,
    maxWidth: "60%",
  },
  title: {
    fontSize: theme.fontSize.sm,
    lineHeight: theme.fontHeight.sm,
    fontFamily: theme.fontFamily.bold,
    color: theme.colors["gray-700"],
    fontWeight: 700,
  },
  description: {
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    fontFamily: theme.fontFamily.base,
    color: theme.colors["gray-500"],
    fontWeight: 400,
  },
  amountSection: { gap: 2, alignItems: "flex-end" },
  currency: {
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    fontFamily: theme.fontFamily.base,
    color: theme.colors["gray-700"],
    fontWeight: 400,
  },
  amountContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "flex-start",
    gap: 4,
  },
  amount: {
    fontSize: theme.fontSize.md,
    lineHeight: theme.fontHeight.md,
    fontFamily: theme.fontFamily.bold,
    color: theme.colors["gray-700"],
    fontWeight: 700,
  },
  quantity: {
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    fontFamily: theme.fontFamily.base,
    color: theme.colors["gray-600"],
    fontWeight: 400,
  },
});
