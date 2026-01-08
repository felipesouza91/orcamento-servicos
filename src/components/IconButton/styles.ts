import { StyleSheet } from "react-native";
import { theme } from "../../themes/theme";

export const styles = StyleSheet.create({
  container: {
    height: 48,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors["gray-100"],
    borderRadius: 48,
    padding: 10,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: theme.colors["gray-300"],
  },
  transparentContainer: {
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderWidth: 0,
    borderColor: "transparent",
  },
  icon: {
    color: theme.colors["purple-base"],
  },
  secundaryIcon: {
    color: theme.colors["gray-600"],
  },
  dangerIcon: {
    color: theme.colors["danger-base"],
  },
});
