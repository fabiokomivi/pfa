import { useResource } from "./useResource";
import { subjectsRepository } from "@/repository/subjects.repository";
export const useSubjects = (opts) => useResource(subjectsRepository, { entityLabel: "matière", ...opts });
