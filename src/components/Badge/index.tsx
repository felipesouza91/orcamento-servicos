import React from "react";
import { Text, View } from "react-native";
import {
  BADGE_STATUS_TITLE,
  BudgetStatus,
} from "../../utils/types/BudgetTypes";
import { styles } from "./styles";

type BadgeProps = {
  type: BudgetStatus;
};

const Badge: React.FC<BadgeProps> = ({ type }) => {
  return (
    <View
      style={[
        styles.container,
        type === "send" && styles.sendContainer,
        type === "draft" && styles.draftContainer,
        type === "approved" && styles.approvedContainer,
        type === "declined" && styles.declinedContainer,
      ]}
    >
      <View
        style={[
          styles.dot,
          type === "send" && styles.sendDot,
          type === "draft" && styles.draftDot,
          type === "approved" && styles.approvedDot,
          type === "declined" && styles.declinedDot,
        ]}
      />
      <Text
        style={[
          styles.title,
          type === "send" && styles.sendTitle,
          type === "draft" && styles.draftTitle,
          type === "approved" && styles.approvedTitle,
          type === "declined" && styles.declinedTitle,
        ]}
      >
        {BADGE_STATUS_TITLE[type]}
      </Text>
    </View>
  );
};

export default Badge;
