import { Service } from "./ServiceType";

export const BADGE_STATUS_TITLE = {
  send: "Enviado",
  draft: "Rascunho",
  approved: "Aprovado",
  declined: "Recusado",
};

export const BADGE_STATUS = ["send", "draft", "approved", "declined"] as const;

export type BudgetStatus = (typeof BADGE_STATUS)[number];

export type ResumeBudget = {
  id: string;
  title: string;
  clientName: string;
  amount: number;
  status: BudgetStatus;
};

export type Budget = {
  id?: string;
  title: string;
  clientName: string;
  status: BudgetStatus;
  services: Service[];
  discount: number;
  createdAt: Date;
  updatedAt?: Date;
};
