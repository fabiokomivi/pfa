import { useResource } from "./useResource";
import { parentsRepository } from "@/repository/parents.repository";
export const useParents = (opts) => useResource(parentsRepository, { entityLabel: "parent", ...opts });
