import { useResource } from "./useResource";
import { levelsRepository } from "@/repository/levels.repository";
export const useLevels = (opts) => useResource(levelsRepository, { entityLabel: "niveau", ...opts });
