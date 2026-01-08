import { Feather } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { format } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import BudgetHeader from "../../components/BudgetHeader";
import Button from "../../components/Button";
import Card from "../../components/Card";
import IconButton from "../../components/IconButton";
import ServiceItem from "../../components/ServiceItem";
import { AppStackProps, BudgetDetialsRouterProp } from "../../routes";
import { deleteById, getBudgetById } from "../../utils/services/BudgetService";
import { Budget } from "../../utils/types/BudgetTypes";
import { styles } from "./styles";
const BudgetDetail: React.FC = () => {
  const [budget, setBudget] = useState<Budget>();
  const { params } = useRoute<BudgetDetialsRouterProp>();
  const navigation = useNavigation<AppStackProps>();
  const subTotal = useMemo(() => {
    return budget
      ? budget.services.reduce(
          (total, item) => total + item.amount * item.quantity,
          0,
        )
      : 0;
  }, [budget]);

  const discountAmount = useMemo(() => {
    return budget ? (budget.discount / 100) * subTotal : 0;
  }, [budget, subTotal]);

  const total = useMemo(() => {
    return subTotal - discountAmount;
  }, [discountAmount, subTotal]);

  async function loadData(id: string) {
    try {
      const data = await getBudgetById(id);
      setBudget(data);
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Erro ao carregar dados, tente novamenter");
    }
  }

  function handleNavigateToEdit() {
    if (budget) {
      navigation.navigate("Budget", {
        data: budget,
      });
    }
  }

  function handleNavigateToClone() {
    if (budget) {
      navigation.navigate("Budget", {
        data: {
          ...budget,
          id: undefined,
        },
      });
    }
  }

  async function handleRemove() {
    Alert.alert("Confirmação", `Deseja remover o orcamento: ${budget?.title}`, [
      { text: "Não", style: "cancel" },
      { text: "Sim", onPress: () => removeData() },
    ]);
  }

  async function removeData() {
    try {
      await deleteById(budget?.id!);
      navigation.navigate("Home");
    } catch (error) {
      Alert.alert("Error", "Erro ao realizar excluxão, tente novamente");
    }
  }

  useEffect(() => {
    if (params.id) {
      loadData(params.id);
    }
  }, [params]);

  if (!budget) {
    return (
      <View>
        <Text>Carregando</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <BudgetHeader title="Orçamento" status={budget.status} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.body}>
          <View style={styles.cardContainer}>
            <View style={styles.cardHeaderContainer}>
              <View style={styles.cardIconContainer}>
                <Feather
                  name="shopping-bag"
                  style={styles.cardIcon}
                  size={20}
                />
              </View>
              <Text style={styles.cardTitle}>{budget.title}</Text>
            </View>
            <View style={styles.cardBody}>
              <View style={styles.containerInfo}>
                <Text style={styles.label}>Cliente</Text>
                <Text style={styles.description}>{budget.clientName}</Text>
              </View>

              <View style={styles.containerInfoRow}>
                <View style={[styles.containerInfo, { flex: 1 }]}>
                  <Text style={styles.label}>Criado em</Text>
                  <Text style={styles.description}>
                    {format(budget.createdAt, "dd/MM/yyyy")}
                  </Text>
                </View>
                <View style={[styles.containerInfo, { flex: 1 }]}>
                  <Text style={styles.label}>Atualizado em</Text>
                  <Text style={styles.description}>
                    {budget.updatedAt
                      ? format(budget.updatedAt, "dd/MM/yyyy")
                      : "-"}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <Card title="Serviços inclusos" iconName="file-text">
            <ScrollView>
              {budget.services.map((item) => (
                <ServiceItem data={item} key={item.id} />
              ))}
            </ScrollView>
          </Card>
          <View style={styles.cardContainer}>
            <View style={styles.amountInfoContainer}>
              <View
                style={[styles.cardIconContainer, { height: 38, width: 38 }]}
              >
                <Feather name="credit-card" style={styles.cardIcon} size={20} />
              </View>
              <View style={styles.amountResumeContainer}>
                <View style={styles.amountSubtotalContainer}>
                  <View style={styles.amountDataSection}>
                    <Text style={styles.amountLabel}>Subtotal</Text>
                    <Text style={styles.amountSubtotalText}>
                      {Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      }).format(subTotal)}
                    </Text>
                  </View>
                  <View style={styles.amountDataSection}>
                    <View style={styles.amountDiscountContainer}>
                      <Text style={styles.amountLabel}>Desconto</Text>
                      <Text style={styles.discountText}>
                        {budget.discount}% off
                      </Text>
                    </View>
                    <Text style={styles.amountDiscountText}>
                      {"- " +
                        Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(discountAmount)}
                    </Text>
                  </View>
                </View>
                <View style={styles.amountDataSection}>
                  <Text style={styles.description}>Investimento total</Text>
                  <View style={styles.amountResumenContainerTotal}>
                    <Text style={styles.totalAmounCurrency}>R$</Text>
                    <Text style={styles.totalAmount}>
                      {Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })
                        .format(total)
                        .replace("R$", "")
                        .trim()}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.footerContainerRow}>
          <IconButton icon="trash" type="danger" onPress={handleRemove} />
          <IconButton icon="copy" onPress={handleNavigateToClone} />
          <IconButton icon="edit-3" onPress={handleNavigateToEdit} />
        </View>
        <Button title="Compartilhar" icon="send" />
      </View>
    </View>
  );
};

export default BudgetDetail;
