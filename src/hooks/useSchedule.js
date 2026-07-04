import { useResource } from "./useResource";
import { scheduleRepository } from "@/repository/schedule.repository";
export const useSchedule = (opts) => useResource(scheduleRepository, { entityLabel: "créneau", ...opts });
