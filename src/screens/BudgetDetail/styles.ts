import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.white },
  body: {
    gap: 20,
    paddingHorizontal: 20,
  },
  scrollContainer: {
    paddingTop: 20,
    paddingBottom: 40,
    gap: 20,
  },
  cardContainer: {
    borderRadius: 10,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: theme.colors["gray-200"],
    overflow: "hidden",
    backgroundColor: theme.colors["gray-100"],
  },
  cardHeaderContainer: {
    flexDirection: "row",
    padding: 16,
    alignItems: "flex-start",
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors["gray-200"],
    borderStyle: "solid",
  },
  cardIconContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors["purple-light"],
    padding: 8,
    borderRadius: 8,
  },
  cardIcon: {
    color: theme.colors["purple-base"],
  },
  cardTitle: {
    fontSize: theme.fontSize.lg,
    fontFamily: theme.fontFamily.bold,
    color: theme.colors["gray-700"],
    lineHeight: theme.fontHeight.lg,
  },
  cardBody: {
    padding: 20,
    gap: 10,
  },
  containerInfo: {
    gap: 4,
  },
  containerInfoRow: {
    flexDirection: "row",
    gap: 12,
  },
  description: {
    fontSize: theme.fontSize.sm,
    fontFamily: theme.fontFamily.bold,
    color: theme.colors["gray-700"],
    lineHeight: theme.fontHeight.sm,
  },
  label: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    color: theme.colors["gray-600"],
    fontWeight: 400,
  },
  amountInfoContainer: {
    flexDirection: "row",
    gap: 16,
    padding: 16,
  },
  amountResumeContainer: {
    flex: 1,
  },
  amountSubtotalContainer: {
    paddingBottom: 8,
    borderStyle: "solid",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors["gray-200"],
    marginBottom: 8,
  },
  amountDataSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  amountDiscountContainer: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  discountText: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    backgroundColor: theme.colors["success-light"],
    borderRadius: 6,
    fontFamily: theme.fontFamily.bold,
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    color: theme.colors["success-dark"],
    fontWeight: 700,
  },

  amountLabel: {
    fontSize: theme.fontSize.sm,
    fontFamily: theme.fontFamily.base,
    color: theme.colors["gray-600"],
    lineHeight: theme.fontHeight.sm,
  },
  amountResumenContainerTotal: {
    flexDirection: "row",
    gap: 4,
    alignItems: "baseline",
  },
  totalAmounCurrency: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    color: theme.colors["gray-700"],
    fontWeight: 400,
  },
  totalAmount: {
    fontFamily: theme.fontFamily.bold,
    fontSize: theme.fontSize.lg,
    lineHeight: theme.fontHeight.lg,
    color: theme.colors["gray-700"],
    fontWeight: 700,
  },
  amountSubtotalText: {
    fontSize: theme.fontSize.xs,
    fontFamily: theme.fontFamily.bold,
    color: theme.colors["gray-600"],
    lineHeight: theme.fontHeight.xs,
    fontWeight: 700,
    textDecorationLine: "line-through",
    textDecorationStyle: "solid",
  },
  amountDiscountText: {
    fontSize: theme.fontSize.xs,
    fontFamily: theme.fontFamily.bold,
    color: theme.colors["success-dark"],
    lineHeight: theme.fontHeight.xs,
    fontWeight: 700,
  },
  footer: {
    marginTop: 5,
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 30,
    paddingBottom: 40,
    paddingHorizontal: 20,

    borderStyle: "solid",
    borderTopWidth: 1,
    borderTopColor: theme.colors["gray-200"],
  },
  footerContainerRow: {
    flexDirection: "row",
    gap: 8,
  },
});
