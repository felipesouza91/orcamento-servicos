import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { styles } from "./styles";

type ButtonProps = TouchableOpacityProps & {
  icon?: keyof typeof Feather.glyphMap;
  title: string;
  type?: "primary" | "secondary" | "danger";
};

const Button: React.FC<ButtonProps> = ({
  icon,
  title,
  type = "primary",
  ...rest
}) => {
  return (
    <TouchableOpacity
      {...rest}
      style={[
        styles.container,
        type !== "primary" && styles.secondaryContainer,
      ]}
      activeOpacity={0.8}
    >
      {icon && (
        <Feather
          name={icon}
          size={24}
          style={[
            styles.icon,
            type === "secondary" && styles.secondaryIcon,
            type === "danger" && styles.dangerIcon,
          ]}
        />
      )}
      <Text
        style={[
          styles.title,
          type === "secondary" && styles.secondaryTitle,
          type === "danger" && styles.dangerTitle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;
