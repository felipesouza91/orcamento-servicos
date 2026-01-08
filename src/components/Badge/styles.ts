import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

//  type: "send" | "draft" | "approved" | "declined";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "auto",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 6,
  },
  sendContainer: {
    backgroundColor: theme.colors["info-light"],
  },
  draftContainer: {
    backgroundColor: theme.colors["gray-300"],
  },
  approvedContainer: {
    backgroundColor: theme.colors["success-light"],
  },
  declinedContainer: {
    backgroundColor: theme.colors["danger-light"],
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 8,
  },
  sendDot: {
    backgroundColor: theme.colors["info-base"],
  },
  draftDot: {
    backgroundColor: theme.colors["gray-400"],
  },
  approvedDot: {
    backgroundColor: theme.colors["success-base"],
  },
  declinedDot: {
    backgroundColor: theme.colors["danger-base"],
  },
  title: {
    fontFamily: theme.fontFamily.bold,
    fontSize: theme.fontSize.xs,
  },
  sendTitle: {
    color: theme.colors["info-dark"],
  },
  draftTitle: {
    color: theme.colors["gray-500"],
  },
  approvedTitle: {
    color: theme.colors["success-dark"],
  },
  declinedTitle: {
    color: theme.colors["danger-dark"],
  },
});
