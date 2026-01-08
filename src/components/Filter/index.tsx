import React, { useState } from "react";
import { Modal, Text, View } from "react-native";
import {
  BADGE_STATUS,
  BADGE_STATUS_TITLE,
  BudgetStatus,
} from "../../utils/types/BudgetTypes";
import { SearchData } from "../../utils/types/FiltersType";
import Badge from "../Badge";
import Button from "../Button";
import Checkbox from "../Checkbox";
import IconButton from "../IconButton";
import Input from "../Input";
import Radio from "../Radio";
import { styles } from "./styles";

type FilterProps = {
  onSearch: (data: SearchData) => void;
};

const ORDER_OPTIONS = [
  {
    type: "new",
    title: "Mais recente",
  },
  {
    type: "old",
    title: "Mais antigo",
  },
  {
    type: "high",
    title: "Maior valor",
  },
  {
    type: "low",
    title: "Menor valor",
  },
];

const Filter: React.FC<FilterProps> = ({ onSearch }) => {
  const [statusFilters, setStatusFilters] = useState<BudgetStatus[]>([]);
  const [order, setOrder] = useState<string | undefined>();
  const [showFilter, setShowFilter] = useState(false);
  const [searchText, setSearchText] = useState<string | undefined>();

  function handleChangeStatus(status: BudgetStatus) {
    const exits = statusFilters.filter((item) => item !== status);
    if (exits.length < statusFilters.length) {
      setStatusFilters(exits);
    } else {
      setStatusFilters((prev) => [...prev, status]);
    }
  }

  function handleSearch() {
    onSearch({ order, status: statusFilters });
    setShowFilter(false);
  }

  function handleResetFilters() {
    setOrder(undefined);
    setStatusFilters([]);
  }

  function handleTextSearch(text: string) {
    setSearchText(text);
    onSearch({ order, searchText: text, status: statusFilters });
  }

  return (
    <View>
      <View style={styles.searchContainer}>
        <Input
          icon="search"
          placeholder="Título ou cliente"
          onChangeText={handleTextSearch}
          value={searchText}
        />
        <IconButton icon="filter" onPress={() => setShowFilter(true)} />
      </View>
      <Modal visible={showFilter} transparent={true}>
        <View style={styles.modal}>
          <View style={styles.container}>
            <View style={styles.header}>
              <Text style={styles.headerText}>Filtrar e ordenar</Text>
              <IconButton
                icon="x"
                transparent
                type="secundary"
                onPress={() => setShowFilter(false)}
              />
            </View>
            <View style={styles.selectContainer}>
              <Text style={styles.subtitle}>Status</Text>
              <View style={styles.selectOptionsContainer}>
                {BADGE_STATUS.map((status) => (
                  <Checkbox
                    title={BADGE_STATUS_TITLE[status]}
                    key={status}
                    isSelect={!!statusFilters.find((item) => item === status)}
                    onPress={() => handleChangeStatus(status)}
                  >
                    <Badge type={status} />
                  </Checkbox>
                ))}
              </View>
            </View>
            <View style={styles.selectContainer}>
              <Text style={styles.subtitle}>Ordernação</Text>
              <View style={styles.selectOptionsContainer}>
                {ORDER_OPTIONS.map((type) => (
                  <Radio
                    title={type.title}
                    key={type.type}
                    isSelected={type.type === order}
                    onPress={() => setOrder(type.type)}
                  />
                ))}
              </View>
            </View>
            <View style={styles.footer}>
              <Button
                title="Resetar fitros"
                type="secondary"
                onPress={handleResetFilters}
              />
              <Button title="Aplicar" icon="check" onPress={handleSearch} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Filter;
