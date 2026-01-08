import React, { useState } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

import Feather from "@expo/vector-icons/Feather";
import { theme } from "../../themes/theme";
import { styles } from "./styles";

type InputProps = TextInputProps & {
  icon?: keyof typeof Feather.glyphMap;
  prefixText?: string;
  sufixText?: string;
  hasError?: boolean;
  size?: "normal" | "small";
  type?: "text" | "textArea";
};

const Input: React.FC<InputProps> = ({
  icon,
  prefixText,
  sufixText,
  hasError = false,
  size = "normal",
  type = "text",
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <View
      style={[
        styles.container,
        size === "normal" && styles.textContainerNormal,

        type === "textArea" && styles.textAreaContainer,
        isFocused && styles.focusContainer,
        hasError && styles.errorContainer,
      ]}
    >
      {icon && (
        <Feather
          name={icon}
          size={20}
          style={[
            styles.iconBase,
            isFocused && styles.focusIconBase,
            hasError && styles.errorIconBase,
          ]}
        />
      )}
      {prefixText && (
        <Text
          style={[
            styles.prefixText,
            isFocused && styles.focusPrefixText,
            hasError && styles.errorPrefixText,
          ]}
        >
          {prefixText}
        </Text>
      )}
      <TextInput
        {...rest}
        style={[
          styles.textContainer,
          type === "textArea" && styles.textAreaContainer,

          size === "normal" && styles.textContainerNormal,
        ]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholderTextColor={theme.colors["gray-500"]}
      />
      {sufixText && (
        <Text
          style={[
            styles.prefixText,
            isFocused && styles.focusPrefixText,
            hasError && styles.errorPrefixText,
          ]}
        >
          {sufixText}
        </Text>
      )}
    </View>
  );
};

export default Input;
