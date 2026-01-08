import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import { theme } from "../../themes/theme";
import { styles } from "./styles";

type CheckboxProps = TouchableOpacityProps & {
  title?: string;
  isSelect?: boolean;
};

const Checkbox: React.FC<CheckboxProps> = ({
  title,
  isSelect = false,
  children,
  ...rest
}) => {
  return (
    <TouchableOpacity style={styles.container} {...rest} activeOpacity={0.9}>
      <View
        style={[styles.iconContainer, isSelect && styles.selectIconContainer]}
      >
        {isSelect && (
          <Feather name="check" color={theme.colors.white} size={16} />
        )}
      </View>
      {title ? <Text style={styles.title}>{title}</Text> : children}
    </TouchableOpacity>
  );
};

export default Checkbox;
