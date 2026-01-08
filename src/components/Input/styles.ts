import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: theme.colors["gray-100"],
    borderColor: theme.colors["gray-300"],
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 16,
  },
  focusContainer: {
    borderColor: theme.colors["purple-base"],
  },
  errorContainer: {
    borderColor: theme.colors["danger-base"],
  },
  iconBase: {
    color: theme.colors["gray-600"],
  },
  focusIconBase: {
    color: theme.colors["purple-base"],
  },
  errorIconBase: {
    color: theme.colors["danger-base"],
  },
  prefixText: {
    fontFamily: theme.fontFamily.bold,
    fontWeight: "700",
    fontSize: theme.fontSize.md,
    lineHeight: theme.fontHeight.lg,
    color: theme.colors["gray-600"],
  },
  focusPrefixText: {
    color: theme.colors["purple-base"],
  },
  errorPrefixText: {
    color: theme.colors["danger-base"],
  },
  textContainer: {
    height: 48,
    color: theme.colors["gray-700"],
    fontSize: theme.fontSize.md,
    fontFamily: theme.fontFamily.base,
    fontWeight: "regular",
  },
  textAreaContainer: {
    height: 150,
    textAlignVertical: "top",
  },
  textContainerNormal: {
    flex: 1,
  },
});
