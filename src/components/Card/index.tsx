import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import { styles } from "./styles";

type CardProps = {
  iconName?: keyof typeof Feather.glyphMap;
  title: string;
  children?: React.ReactNode;
  footer?: () => React.ReactNode;
};

const Card: React.FC<CardProps> = ({ children, footer, title, iconName }) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Feather name={iconName} style={styles.icon} size={16} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.body}>{children}</View>
      {footer && footer()}
    </View>
  );
};

export default Card;
