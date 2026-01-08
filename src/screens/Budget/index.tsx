import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import * as Crypto from "expo-crypto";
import React, { useCallback, useMemo, useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import Badge from "../../components/Badge";
import BudgetHeader from "../../components/BudgetHeader";
import Button from "../../components/Button";
import Card from "../../components/Card";
import Input from "../../components/Input";
import Radio from "../../components/Radio";
import ServiceItem from "../../components/ServiceItem";
import ServiceModal from "../../components/ServiceModal";
import { AppStackProps, BudgetRouterProp } from "../../routes";
import { saveBudget, update } from "../../utils/services/BudgetService";
import { BudgetStatus } from "../../utils/types/BudgetTypes";
import { Service } from "../../utils/types/ServiceType";
import { styles } from "./styles";

const Budget: React.FC = () => {
  const { params } = useRoute<BudgetRouterProp>();
  const navigation = useNavigation<AppStackProps>();
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [editService, setEditService] = useState<Service | undefined>();
  const [discount, setDiscount] = useState<number>(0);

  const [title, setTitle] = useState<string>();
  const [clientName, setClientName] = useState<string>();
  const [status, setStatus] = useState<BudgetStatus>();
  const [services, setServices] = useState<Service[]>([]);

  const totalItens = useMemo(() => {
    return services.reduce((total, item) => total + item.quantity, 0);
  }, [services]);

  const subTotal = useMemo(() => {
    return services.reduce(
      (total, item) => total + item.amount * item.quantity,
      0,
    );
  }, [services]);

  const discountAmount = useMemo(() => {
    return (discount / 100) * subTotal;
  }, [discount, subTotal]);

  const total = useMemo(() => {
    return subTotal - discountAmount;
  }, [discountAmount, subTotal]);

  function handleEditService(data?: Service) {
    setEditService(data);
    setShowServiceModal(true);
  }

  function handleChangeDiscount(value: string) {
    const number = Number(value);
    if (number >= 0 && number <= 100) {
      setDiscount(number);
    }
  }

  function handleAddServices(data: Service) {
    if (!data.id) {
      setServices([...services, { ...data, id: Crypto.randomUUID() }]);
    } else {
      const updated = services.map((item) => {
        if (item.id === data.id) {
          return {
            ...data,
          };
        }
        return item;
      });
      setServices(updated);
    }
  }

  function handleRemoveService(id: string) {
    const filterd = services.filter((item) => item.id !== id);
    setServices(filterd);
  }

  async function handleSave() {
    try {
      if (
        !title ||
        !clientName ||
        !status ||
        services.length === 0 ||
        title.trim().length < 1 ||
        clientName.trim().length < 1
      ) {
        Alert.alert("Erro", "Preencha os campos");
        return;
      }

      if (!params?.data.id) {
        const id = Crypto.randomUUID();
        await saveBudget({
          title,
          clientName,
          createdAt: new Date(),
          services,
          status,
          id,
          discount,
        });
        Alert.alert("Sucesso", "Orçamento salvo com sucesso");
      } else {
        await update({
          title,
          clientName,
          createdAt: params.data.createdAt,
          updatedAt: new Date(),
          services,
          status,
          id: params.data.id,
          discount,
        });
        Alert.alert("Sucesso", "Orçamento atualizado com sucesso");
      }

      navigation.navigate("Home");
    } catch (error) {
      Alert.alert(
        "Erro",
        "Erro ao salvar entre em contato com o desenvolvedor",
      );
    }
  }

  useFocusEffect(
    useCallback(() => {
      if (params && params.data) {
        setServices(
          params.data.services.map((item) => ({
            ...item,
            id: Crypto.randomUUID(),
          })),
        );
        setDiscount(params.data.discount);
        setTitle(params.data.title);
        setClientName(params.data.clientName);
        setStatus(params.data.status);
      }
    }, [params]),
  );

  return (
    <View style={styles.screen}>
      <BudgetHeader title="Orçamento" status={status} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.body}>
          <Card iconName="shopping-cart" title="Informações gerais">
            <View style={styles.infoContainer}>
              <Input
                placeholder="Título"
                onChangeText={setTitle}
                value={title}
              />
              <Input
                placeholder="Cliente"
                onChangeText={setClientName}
                value={clientName}
              />
            </View>
          </Card>
          <Card title="Status" iconName="tag">
            <View style={styles.statusContainer}>
              <View style={styles.statusOptionContainer}>
                <Radio
                  onPress={() => setStatus("draft")}
                  isSelected={status === "draft"}
                >
                  <Badge type="draft" />
                </Radio>
                <Radio
                  onPress={() => setStatus("send")}
                  isSelected={status === "send"}
                >
                  <Badge type="send" />
                </Radio>
              </View>
              <View style={styles.statusOptionContainer}>
                <Radio
                  onPress={() => setStatus("approved")}
                  isSelected={status === "approved"}
                >
                  <Badge type="approved" />
                </Radio>
                <Radio
                  onPress={() => setStatus("declined")}
                  isSelected={status === "declined"}
                >
                  <Badge type="declined" />
                </Radio>
              </View>
            </View>
          </Card>
          <Card title="Serviços inclusos" iconName="file-text">
            <ScrollView>
              {services.map((item) => (
                <ServiceItem
                  data={item}
                  onEdit={() => handleEditService(item)}
                  key={item.id}
                />
              ))}
            </ScrollView>
            <Button
              title="Adicionar serviço"
              icon="plus"
              type="secondary"
              onPress={() => handleEditService(undefined)}
            />
          </Card>
          <Card
            title="Investimento"
            iconName="credit-card"
            footer={() => (
              <View style={styles.footerContainer}>
                <Text>Valor total</Text>
                <View style={styles.amountResumeContainer}>
                  <Text style={styles.discountResume}>
                    {Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(subTotal)}
                  </Text>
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
            )}
          >
            <View style={styles.investContainer}>
              <View style={styles.rowContainer}>
                <Text>Subtotal</Text>
                <View style={styles.subTotalContainer}>
                  <Text style={styles.quantity}>{totalItens} itens</Text>
                  <View style={styles.amountsContainer}>
                    <Text style={styles.currencyItensAmount}>R$</Text>
                    <Text style={styles.itensAmount}>
                      {Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })
                        .format(subTotal)
                        .replace("R$", "")
                        .trim()}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.rowContainer}>
                <View style={styles.discountContainer}>
                  <Text>Desconto</Text>
                  <Input
                    maxLength={3}
                    sufixText="%"
                    keyboardType="numeric"
                    size="small"
                    onChangeText={handleChangeDiscount}
                    value={discount.toString()}
                  />
                </View>
                <View style={styles.discountAmountsContainer}>
                  <Text style={styles.currencyDiscount}>- R$</Text>
                  <Text style={styles.discount}>
                    {Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })
                      .format(discountAmount)
                      .replace("R$", "")
                      .trim()}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Button title="Cancelar" type="secondary" />
        <Button title="Salvar" icon="check" onPress={handleSave} />
      </View>
      <ServiceModal
        visible={showServiceModal}
        onClose={() => setShowServiceModal(false)}
        data={editService}
        onSave={handleAddServices}
        onRemove={handleRemoveService}
      />
    </View>
  );
};

export default Budget;
