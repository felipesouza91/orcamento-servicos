import React, { useEffect, useState } from "react";
import { Alert, Modal, ModalProps, Text, TextInput, View } from "react-native";
import { Service } from "../../utils/types/ServiceType";
import Button from "../Button";
import IconButton from "../IconButton";
import Input from "../Input";
import { styles } from "./styles";

type ServiceModalProps = ModalProps & {
  data?: Service;
  onClose: () => void;
  onSave: (data: Service) => void;
  onRemove?: (id: string) => void;
};

const ServiceModal: React.FC<ServiceModalProps> = ({
  data,
  onClose,
  onSave,
  onRemove,
  ...rest
}) => {
  const [id, setId] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(0);
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState("");

  function handleChangeQuantity(value: string) {
    const number = Number(value);
    if (number >= 0) {
      setQuantity(number);
    }
  }
  function handleChangeAmount(value: string) {
    setAmount(value.replaceAll(",", "."));
  }

  function handleRemove() {
    onRemove && onRemove(id!);
    handleClear();
    onClose();
  }
  function handleSave() {
    if (title.trim().length < 1 || amount.trim().length < 1 || quantity === 0) {
      Alert.alert("Error ao salvar", "Preencha os valores ");
      return;
    }

    const amountNum = Number(amount);
    if (amountNum <= 0) {
      Alert.alert("Error ao salvar", "Preencha os valores ");
    }
    onSave({
      quantity,
      title,
      amount: amountNum,
      description,
      id,
    });
    handleClear();
    onClose();
  }

  function handleClear() {
    setId(undefined);
    setQuantity(0);
    setTitle("");
    setDescription("");
    setAmount("");
  }

  useEffect(() => {
    if (data) {
      setId(data.id);
      setQuantity(data.quantity);
      setTitle(data.title);
      setDescription(data.description);
      setAmount(
        Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
        })
          .format(data.amount)
          .replace("R$", "")
          .trim(),
      );
    }
    return () => handleClear();
  }, [data]);

  return (
    <Modal {...rest} transparent={true}>
      <View style={styles.modal}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerText}>Serviço</Text>
            <IconButton
              icon="x"
              transparent
              type="secundary"
              onPress={() => onClose()}
            />
          </View>
          <View style={styles.body}>
            <Input placeholder="Title" onChangeText={setTitle} value={title} />
            <Input
              placeholder="Decription"
              multiline={true}
              numberOfLines={4}
              type="textArea"
              onChangeText={setDescription}
              value={description}
            />
            <View style={styles.sectionContainer}>
              <Input
                prefixText="R$"
                keyboardType="decimal-pad"
                onChangeText={handleChangeAmount}
                value={amount.toString()}
              />
              <View style={styles.quantityContainer}>
                <IconButton
                  icon="minus"
                  transparent
                  onPress={() =>
                    quantity > 0 ? setQuantity(quantity - 1) : null
                  }
                />
                <TextInput
                  value={quantity.toString()}
                  onChangeText={handleChangeQuantity}
                  keyboardType="numeric"
                  maxLength={3}
                />
                <IconButton
                  icon="plus"
                  transparent
                  onPress={() =>
                    quantity < 999 ? setQuantity(quantity + 1) : null
                  }
                />
              </View>
            </View>
          </View>
          <View style={styles.footer}>
            {id ? (
              <IconButton icon="trash" type="danger" onPress={handleRemove} />
            ) : (
              <Button title="Resetar fitros" type="secondary" />
            )}
            <Button title="Salvar" icon="check" onPress={handleSave} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ServiceModal;
