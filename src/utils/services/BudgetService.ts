import { compareAsc, compareDesc } from "date-fns";
import * as SecureStore from "expo-secure-store";
import { Budget, ResumeBudget } from "../types/BudgetTypes";
import { SearchData } from "../types/FiltersType";
import { Service } from "../types/ServiceType";
const BUDGET_STORAGE_NNAME = "budget-service-budgets";

export async function getAllBudgets(filter?: SearchData): Promise<Budget[]> {
  const data = await SecureStore.getItemAsync(BUDGET_STORAGE_NNAME);
  let values: Budget[] = data !== null ? JSON.parse(data) : [];
  if (filter) {
    if (filter.order) {
      switch (filter.order) {
        case "new": {
          values = values.sort((a, b) => compareDesc(a.createdAt, b.createdAt));
          break;
        }
        case "old": {
          values = values.sort((a, b) => compareAsc(a.createdAt, b.createdAt));
          break;
        }
        case "high": {
          values = values.sort(
            (a, b) =>
              calcAmount(a.services, a.discount) -
              calcAmount(b.services, b.discount),
          );
          break;
        }
        case "low": {
          values = values.sort(
            (a, b) =>
              calcAmount(b.services, b.discount) -
              calcAmount(a.services, a.discount),
          );
          break;
        }
      }
    }
    if (filter.status && filter.status.length > 0) {
      values = values.filter((item) => filter.status!.includes(item.status));
    }
    if (filter.searchText) {
      values = values.filter(
        (item) =>
          item.clientName.includes(filter.searchText!) ||
          item.title.includes(filter.searchText!),
      );
    }
  }
  return values;
}

export async function getAllResumeBudgets(
  filter?: SearchData,
): Promise<ResumeBudget[]> {
  const data = await getAllBudgets(filter);
  return data.map((item) => ({
    title: item.title,
    clientName: item.clientName,
    id: item.id!,
    status: item.status,
    amount: calcAmount(item.services, item.discount),
  }));
}

export async function getBudgetById(id: string): Promise<Budget> {
  try {
    const storageData = await getAllBudgets();
    const exits = storageData.find((item) => item.id === id);
    if (!exits) {
      throw new Error("Budget not exists");
    }
    return exits;
  } catch (error) {
    throw error;
  }
}
export async function saveBudget(data: Budget): Promise<void> {
  try {
    const storageData = await getAllBudgets();
    const exits = storageData.find((item) => item.id === data.id);
    if (exits) {
      throw new Error("Budget alread exists");
    }
    data.createdAt = new Date();
    storageData.push(data);
    await SecureStore.setItemAsync(
      BUDGET_STORAGE_NNAME,
      JSON.stringify(storageData),
    );
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function update(data: Budget): Promise<void> {
  try {
    const storageData = await getAllBudgets();
    const updatedValues = storageData.map((item) => {
      if (item.id === data.id) {
        return data;
      }
      return item;
    });
    await SecureStore.setItemAsync(
      BUDGET_STORAGE_NNAME,
      JSON.stringify(updatedValues),
    );
  } catch (error) {
    throw error;
  }
}

export async function deleteById(id: string): Promise<void> {
  try {
    const storageData = await getAllBudgets();
    const updatedValues = storageData.filter((item) => item.id !== id);
    await SecureStore.setItemAsync(
      BUDGET_STORAGE_NNAME,
      JSON.stringify(updatedValues),
    );
  } catch (error) {
    throw error;
  }
}

export function calcAmount(services: Service[], discount: number): number {
  return (
    services.reduce((total, item) => total + item.amount * item.quantity, 0) *
    (1 - discount / 100)
  );
}
