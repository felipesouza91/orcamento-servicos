import { NavigationContainer, RouteProp } from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from "@react-navigation/native-stack";
import React from "react";
import Budget from "../screens/Budget";
import BudgetDetail from "../screens/BudgetDetail";
import Home from "../screens/Home";
import { Budget as BudgetType } from "../utils/types/BudgetTypes";

export type AppRoutesProps = {
  Home: undefined;
  Budget:
    | {
        data: BudgetType;
      }
    | undefined;
  BudgetDetail: {
    id: string;
  };
};

export type AppStackProps = NativeStackNavigationProp<AppRoutesProps>;

export type BudgetRouterProp = RouteProp<AppRoutesProps, "Budget">;

export type BudgetDetialsRouterProp = RouteProp<AppRoutesProps, "BudgetDetail">;

const { Navigator, Screen } = createNativeStackNavigator<AppRoutesProps>();

const AppRoutes: React.FC = () => {
  return (
    <NavigationContainer>
      <Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Screen name="Home" component={Home} />
        <Screen name="Budget" component={Budget} />
        <Screen name="BudgetDetail" component={BudgetDetail} />
      </Navigator>
    </NavigationContainer>
  );
};

export default AppRoutes;
