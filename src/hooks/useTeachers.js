import { useResource } from "./useResource";
import { teachersRepository } from "@/repository/teachers.repository";
export const useTeachers = (opts) => useResource(teachersRepository, { entityLabel: "enseignant", ...opts });
