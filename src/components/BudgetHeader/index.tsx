import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Text, View } from "react-native";
import { BudgetStatus } from "../../utils/types/BudgetTypes";
import Badge from "../Badge";
import IconButton from "../IconButton";
import { styles } from "./styles";

type BudgetHeaderProps = {
  title: string;
  status?: BudgetStatus;
};

const BudgetHeader: React.FC<BudgetHeaderProps> = ({ title, status }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <IconButton
        icon="chevron-left"
        transparent
        type="secundary"
        onPress={() => navigation.goBack()}
      />
      <Text style={styles.title}>{title}</Text>
      {status ? <Badge type={status} /> : <View />}
    </View>
  );
};

export default BudgetHeader;
