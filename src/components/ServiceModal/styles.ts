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
  body: { paddingHorizontal: 20, gap: 12 },

  sectionContainer: {
    flex: 1,
    flexDirection: "row",
    gap: 8,
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 30,

    borderStyle: "solid",
    borderTopWidth: 1,
    borderTopColor: theme.colors["gray-200"],
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: theme.colors["gray-100"],
    borderColor: theme.colors["gray-300"],
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 2,
  },
});
