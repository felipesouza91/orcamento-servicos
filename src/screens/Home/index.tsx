import { useFocusEffect, useNavigation } from "@react-navigation/native";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import BudgetItem from "../../components/BudgetItem";
import Filter from "../../components/Filter";
import Header from "../../components/Header";
import { AppStackProps } from "../../routes";
import { getAllResumeBudgets } from "../../utils/services/BudgetService";
import { ResumeBudget } from "../../utils/types/BudgetTypes";
import { SearchData } from "../../utils/types/FiltersType";
import { styles } from "./styles";

const Home: React.FC = () => {
  const [budgets, setBudgets] = useState<ResumeBudget[]>([]);
  const navigation = useNavigation<AppStackProps>();
  const [filter, setFilter] = useState<SearchData>();

  async function loadData(filter?: SearchData) {
    const data = await getAllResumeBudgets(filter);
    setBudgets(data);
  }

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  useEffect(() => {
    loadData(filter);
  }, [filter]);

  function handleEdit(id: string) {
    navigation.navigate("BudgetDetail", { id });
  }

  return (
    <View style={styles.container}>
      <Header />
      <Filter onSearch={setFilter} />
      <FlatList
        data={budgets}
        showsVerticalScrollIndicator={false}
        style={styles.listContainer}
        contentContainerStyle={styles.listContetStyle}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={() => (
          <View style={styles.emptyTextContainer}>
            <Text style={styles.emptyText}>
              Não foi encontrado nenhum orçamento
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleEdit(item.id)}>
            <BudgetItem data={item} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default Home;
