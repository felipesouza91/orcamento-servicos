import React from "react";
import { Text, View } from "react-native";
import { ResumeBudget } from "../../utils/types/BudgetTypes";
import Badge from "../Badge";
import { styles } from "./styles";

type BudgetItemProps = {
  data: ResumeBudget;
};

const BudgetItem: React.FC<BudgetItemProps> = ({ data }) => {
  return (
    <View style={styles.container}>
      <View style={styles.descriptionContainer}>
        <Text style={styles.title}>{data.title}</Text>
        <Text style={styles.companyName}>{data.clientName}</Text>
      </View>

      <View style={styles.amountContainer}>
        <Text>R$</Text>
        <Text style={styles.amount}>
          {Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          })
            .format(data.amount)
            .replace("R$", "")
            .trim()}
        </Text>
      </View>
      <View style={styles.badgeWrapper}>
        <Badge type={data.status} />
      </View>
    </View>
  );
};

export default BudgetItem;
