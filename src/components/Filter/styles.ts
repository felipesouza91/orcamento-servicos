import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  modal: {
    flex: 1,
    backgroundColor: "rgb(0,0,0,0.2)",
  },
  container: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    flex: 1,
    backgroundColor: theme.colors.white,
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    gap: 20,
    marginBottom: 0,
  },
  searchContainer: {
    width: "100%",
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 24,
    gap: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 22,
    paddingHorizontal: 20,
    borderStyle: "solid",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors["gray-200"],
  },
  headerText: {
    flex: 1,
    fontFamily: theme.fontFamily.bold,
    fontSize: theme.fontSize.sm,
    lineHeight: theme.fontHeight.sm,
    color: theme.colors["gray-700"],
  },
  selectContainer: { paddingHorizontal: 20, gap: 16 },
  subtitle: {
    fontFamily: theme.fontFamily.base,
    fontSize: theme.fontSize.xs,
    lineHeight: theme.fontHeight.xs,
    color: theme.colors["gray-500"],
  },
  selectOptionsContainer: {
    gap: 12,
  },
  footer: {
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
