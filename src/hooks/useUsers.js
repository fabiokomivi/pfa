import { useResource } from "./useResource";
import { usersRepository } from "@/repository/users.repository";
export const useUsers = (opts) => useResource(usersRepository, { entityLabel: "utilisateur", ...opts });
