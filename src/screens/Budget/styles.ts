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
  },
  infoContainer: {
    gap: 12,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  statusOptionContainer: {
    gap: 13,
  },
  investContainer: {
    gap: 12,
  },
  rowContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  subTotalContainer: {
    flexDirection: "row",
    gap: 12,
  },
  discountContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  quantity: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    color: theme.colors["gray-600"],
    fontWeight: 400,
  },
  amountsContainer: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
  currencyItensAmount: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    color: theme.colors["gray-700"],
    fontWeight: 400,
  },
  itensAmount: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.sm,
    lineHeight: theme.fontHeight.sm,
    color: theme.colors["gray-700"],
    fontWeight: 400,
  },
  discountAmountsContainer: {
    flex: 1,
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  currencyDiscount: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    color: theme.colors["danger-base"],
    fontWeight: 400,
  },
  discount: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.sm,
    lineHeight: theme.fontHeight.sm,
    color: theme.colors["danger-base"],
    fontWeight: 400,
  },
  footerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: theme.colors["gray-100"],
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  amountResumeContainer: {
    alignItems: "flex-end",
  },
  amountResumenContainerTotal: {
    flexDirection: "row",
    gap: 4,
    alignItems: "baseline",
  },
  discountResume: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    color: theme.colors["gray-600"],
    fontWeight: 400,
    textDecorationLine: "line-through",
    textDecorationStyle: "solid",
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
  footer: {
    marginTop: 5,
    flexDirection: "row",
    gap: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 40,

    borderStyle: "solid",
    borderTopWidth: 1,
    borderTopColor: theme.colors["gray-200"],
  },
});
