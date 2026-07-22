import { useResource } from "./useResource";
import { classesRepository } from "@/repository/classes.repository";
export const useClasses = (opts) => useResource(classesRepository, { entityLabel: "classe", ...opts });
