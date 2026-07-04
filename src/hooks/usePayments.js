import { useResource } from "./useResource";
import { paymentsRepository } from "@/repository/payments.repository";
export const usePayments = (opts) => useResource(paymentsRepository, { entityLabel: "paiement", ...opts });
