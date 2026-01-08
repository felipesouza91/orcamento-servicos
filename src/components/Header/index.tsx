import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Text, View } from "react-native";
import { AppStackProps } from "../../routes";
import Button from "../Button";
import { styles } from "./styles";

const Header: React.FC = () => {
  const navigation = useNavigation<AppStackProps>();
  function handleNewBudget() {
    navigation.navigate("Budget");
  }
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Orçamentos</Text>
        <Text style={styles.subtitle}>Você tem 1 item em rascunho</Text>
      </View>
      <Button title="Novo" icon="plus" onPress={handleNewBudget} />
    </View>
  );
};

export default Header;
