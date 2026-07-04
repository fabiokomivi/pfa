import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

/**
 * Hook générique construit autour d'un repository (auto liste + CRUD).
 * Chaque repository possède sa propre instance axios (via createApi()).
 */
export function useResource(repository, { autoLoad = true, entityLabel = "élément" } = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await repository.list();
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e);
      toast.error(`Impossible de charger les ${entityLabel}s`);
    } finally {
      setLoading(false);
    }
  }, [repository, entityLabel]);

  useEffect(() => {
    if (autoLoad) load();
  }, [autoLoad, load]);

  const create = async (payload) => {
    try {
      const { data } = await repository.create(payload);
      setItems((prev) => [...prev, data]);
      toast.success(`${entityLabel} créé`);
      return data;
    } catch (e) {
      toast.error(`Erreur lors de la création`);
      throw e;
    }
  };

  const update = async (id, payload) => {
    try {
      const { data } = await repository.update(id, payload);
      setItems((prev) => prev.map((it) => (it.id === id ? data : it)));
      toast.success(`${entityLabel} mis à jour`);
      return data;
    } catch (e) {
      toast.error(`Erreur lors de la mise à jour`);
      throw e;
    }
  };

  const remove = async (id) => {
    try {
      await repository.remove(id);
      setItems((prev) => prev.filter((it) => it.id !== id));
      toast.success(`${entityLabel} supprimé`);
    } catch (e) {
      toast.error(`Erreur lors de la suppression`);
      throw e;
    }
  };

  return { items, loading, error, reload: load, create, update, remove };
}
