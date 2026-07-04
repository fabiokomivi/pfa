import { useResource } from "./useResource";
import { absencesRepository } from "@/repository/absences.repository";
export const useAbsences = (opts) => useResource(absencesRepository, { entityLabel: "absence", ...opts });
