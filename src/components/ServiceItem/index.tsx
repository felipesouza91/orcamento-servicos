import React from "react";
import { Text, View } from "react-native";
import { Service } from "../../utils/types/ServiceType";
import IconButton from "../IconButton";
import { styles } from "./styles";

type ServiceItemProps = {
  data: Service;
  onEdit?: () => void;
};

const ServiceItem: React.FC<ServiceItemProps> = ({ data, onEdit }) => {
  function handleEdit() {
    onEdit && onEdit();
  }

  return (
    <View style={styles.container}>
      <View style={styles.sectionContainer}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          {data.title}
        </Text>
        <Text style={styles.description} numberOfLines={1} ellipsizeMode="tail">
          {data.description}
        </Text>
      </View>
      <View style={styles.amountSection}>
        <View style={styles.amountContainer}>
          <Text style={styles.currency}>R$</Text>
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

        <Text style={styles.quantity}>Qt: {data.quantity}</Text>
      </View>
      {onEdit && <IconButton icon="edit-3" transparent onPress={handleEdit} />}
    </View>
  );
};

export default ServiceItem;
