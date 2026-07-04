import { useResource } from "./useResource";
import { gradesRepository } from "@/repository/grades.repository";
export const useGrades = (opts) => useResource(gradesRepository, { entityLabel: "note", ...opts });
