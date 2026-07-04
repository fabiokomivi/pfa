import { useResource } from "./useResource";
import { studentsRepository } from "@/repository/students.repository";
export const useStudents = (opts) => useResource(studentsRepository, { entityLabel: "élève", ...opts });
