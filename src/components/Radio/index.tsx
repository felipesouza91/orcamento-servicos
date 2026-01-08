import React from "react";
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import { styles } from "./styles";

type RadioProps = TouchableOpacityProps & {
  title?: string;
  isSelected?: boolean;
};

const Radio: React.FC<RadioProps> = ({
  title,
  isSelected = false,
  children,
  ...rest
}) => {
  return (
    <TouchableOpacity style={styles.container} {...rest} activeOpacity={0.9}>
      <View
        style={[styles.iconContainer, isSelected && styles.selectIconContainer]}
      >
        {isSelected && <View style={styles.icon} />}
      </View>
      {title ? <Text style={styles.title}>{title}</Text> : children}
    </TouchableOpacity>
  );
};

export default Radio;
