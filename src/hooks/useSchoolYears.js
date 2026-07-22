import { useResource } from "./useResource";
import { schoolYearsRepository } from "@/repository/schoolYears.repository";
export const useSchoolYears = (opts) => useResource(schoolYearsRepository, { entityLabel: "année scolaire", ...opts });
