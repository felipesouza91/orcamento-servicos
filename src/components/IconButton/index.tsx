import { Feather } from "@expo/vector-icons";
import React from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import { styles } from "./styles";

type IconButtonProps = TouchableOpacityProps & {
  icon: keyof typeof Feather.glyphMap;
  type?: "primary" | "secundary" | "danger";
  transparent?: boolean;
};

const IconButton: React.FC<IconButtonProps> = ({
  icon,
  transparent = false,
  type = "primary",
  ...rest
}) => {
  return (
    <TouchableOpacity
      {...rest}
      style={[styles.container, transparent && styles.transparentContainer]}
      activeOpacity={0.8}
    >
      <Feather
        name={icon}
        size={24}
        style={[
          styles.icon,
          type === "danger" && styles.dangerIcon,
          type === "secundary" && styles.secundaryIcon,
        ]}
      />
    </TouchableOpacity>
  );
};

export default IconButton;
