import { BudgetStatus } from "./BudgetTypes";

export type SearchData = {
  searchText?: string;
  order?: string;
  status?: BudgetStatus[];
};
