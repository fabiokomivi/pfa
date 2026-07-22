import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input, Label, Select } from "@/components/ui-jsx/Form";
import { Button } from "@/components/ui-jsx/Button";

/**
 * Fabrique de formulaire simple à partir d'une liste de champs et d'un schema zod.
 * fields: [{ name, label, type?, options?, placeholder?, span? }]
 */
export function makeForm({ schema, fields, defaultValues }) {
  return function GeneratedForm({ initial, onSubmit, submitting }) {
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
      resolver: zodResolver(schema),
      defaultValues: initial || defaultValues,
    });

    useEffect(() => {
      reset(initial || defaultValues);
    }, [initial, defaultValues, reset]);

    return (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {fields.map((f) => (
            <div key={f.name} className={f.span === 2 ? "col-span-2 space-y-1.5" : "space-y-1.5"}>
              <Label>{f.label}</Label>
              {f.type === "select" ? (
                <Select {...register(f.name)}>
                  <option value="">— Choisir —</option>
                  {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </Select>
              ) : (
                <Input
                  type={f.type || "text"}
                  placeholder={f.placeholder}
                  step={f.type === "number" ? "any" : undefined}
                  {...register(f.name, f.type === "number" ? { valueAsNumber: true } : {})}
                />
              )}
              {errors[f.name] && <p className="text-xs text-destructive">{errors[f.name].message}</p>}
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="submit" disabled={submitting}>{submitting ? "Enregistrement…" : "Enregistrer"}</Button>
        </div>
      </form>
    );
  };
}

export { z };
