import { useState } from "react";
import { Pencil, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui-jsx/Button";
import { Card, CardContent } from "@/components/ui-jsx/Card";
import { Modal } from "@/components/ui-jsx/Modal";
import { PageHeader, EmptyState } from "@/components/ui-jsx/PageBits";
import { useAuth } from "@/contexts/AuthContext";

/**
 * Table CRUD générique.
 * columns: [{ key, header, render?(row) }]
 * FormComponent: composant du formulaire (props: initial, onSubmit, submitting)
 * canWrite: rôles autorisés à créer/modifier/supprimer (défaut: ADMIN + CENSEUR)
 */
export default function CrudTable({
  title, subtitle, resource, columns, FormComponent,
  canWrite = ["ADMIN", "CENSEUR"], newLabel = "Ajouter",
  canCreate = true, canEdit = true, canDelete = true, renderActions,
}) {
  const { hasRole } = useAuth();
  const writable = hasRole(canWrite);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const showActions = writable && (canEdit || canDelete || renderActions);

  const openNew = () => { setEditing(null); setOpen(true); };
  const openEdit = (row) => { setEditing(row); setOpen(true); };

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      if (editing) await resource.update(editing.id, values);
      else await resource.create(values);
      setOpen(false);
    } finally { setSubmitting(false); }
  };

  const onDelete = async (row) => {
    if (!confirm(`Supprimer cet élément ?`)) return;
    await resource.remove(row.id);
  };

  return (
    <div>
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={writable && canCreate && (
          <Button onClick={openNew}>
            <Plus className="h-4 w-4" /> {newLabel}
          </Button>
        )}
      />
      {resource.loading ? (
        <Card><CardContent className="p-8 text-center text-muted-foreground">Chargement…</CardContent></Card>
      ) : resource.items.length === 0 ? (
        <EmptyState title="Aucune donnée" description="Créez le premier élément pour démarrer." />
      ) : (
        <Card>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr>
                  {columns.map((c) => <th key={c.key} className="px-4 py-3 font-medium">{c.header}</th>)}
                  {showActions && <th className="px-4 py-3 w-32 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {resource.items.map((row) => (
                  <tr key={row.id} className="border-t hover:bg-muted/30">
                    {columns.map((c) => (
                      <td key={c.key} className="px-4 py-3">
                        {c.render ? c.render(row) : row[c.key]}
                      </td>
                    ))}
                    {showActions && (
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1">
                          {renderActions?.(row)}
                          {canEdit && <Button variant="ghost" size="icon" onClick={() => openEdit(row)} aria-label="Modifier"><Pencil className="h-4 w-4" /></Button>}
                          {canDelete && <Button variant="ghost" size="icon" onClick={() => onDelete(row)} aria-label="Supprimer"><Trash2 className="h-4 w-4 text-destructive" /></Button>}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Modifier" : newLabel}
      >
        <FormComponent initial={editing} onSubmit={onSubmit} submitting={submitting} />
      </Modal>
    </div>
  );
}
