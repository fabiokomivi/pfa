import { useResource } from "./useResource";
import { enrollmentsRepository } from "@/repository/enrollments.repository";
export const useEnrollments = (opts) => useResource(enrollmentsRepository, { entityLabel: "inscription", ...opts });
