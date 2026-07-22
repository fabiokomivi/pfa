import { useMemo, useState, useEffect } from "react";
import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useClasses } from "@/hooks/useClasses";
import { useLevels } from "@/hooks/useLevels";
import { useSchoolYears } from "@/hooks/useSchoolYears";
import { Label, Select } from "@/components/ui-jsx/Form";
import { Card, CardContent } from "@/components/ui-jsx/Card";

const schema = z.object({
  level: z.string().min(1, "Niveau requis"),
  school_year: z.string().min(1, "Année scolaire requise"),
  name: z.string().min(1, "Nom requis"),
});

export default function ClassesPage() {
  const classes = useClasses();
  const levels = useLevels();
  const schoolYears = useSchoolYears();

  const [yearFilter, setYearFilter] = useState("");

  // Default filter to current year once loaded
  useEffect(() => {
    if (!yearFilter && schoolYears.items.length) {
      const current = schoolYears.items.find((y) => y.current) || schoolYears.items[0];
      setYearFilter(current.id);
    }
  }, [schoolYears.items, yearFilter]);

  const Form = useMemo(
    () =>
      makeForm({
        schema,
        defaultValues: { level: "", school_year: yearFilter || "", name: "" },
        fields: [
          {
            name: "school_year",
            label: "Année scolaire",
            type: "select",
            span: 2,
            options: schoolYears.items.map((y) => ({ value: y.id, label: y.name })),
          },
          {
            name: "level",
            label: "Niveau",
            type: "select",
            span: 2,
            options: levels.items.map((l) => ({ value: l.id, label: l.name })),
          },
          { name: "name", label: "Nom de la classe", span: 2, placeholder: "Ex: 6e A, Tle D..." },
        ],
      }),
    [levels.items, schoolYears.items, yearFilter],
  );

  const levelName = (id) => levels.items.find((l) => String(l.id) === String(id))?.name || "—";

  const getSchoolYearValue = (value) => {
    if (value === null || value === undefined) return "";
    if (typeof value === "object") return value.name || value.id || value.label || "";
    return String(value);
  };

  const yearMatches = (value, selectedYearId) => {
    if (!selectedYearId) return true;
    const candidate = getSchoolYearValue(value);
    if (!candidate) return false;
    return String(candidate) === String(selectedYearId) ||
      schoolYears.items.some((y) => String(y.id) === String(selectedYearId) && String(y.name) === candidate);
  };

  const yearLabel = (value) => {
    const text = getSchoolYearValue(value);
    if (!text) return "—";
    const match = schoolYears.items.find((y) => String(y.id) === text || String(y.name) === text);
    return match?.name || text;
  };

  const filtered = {
    ...classes,
    items: yearFilter
      ? classes.items.filter((c) => yearMatches(c.school_year ?? c.schoolYear ?? c.schoolYearId ?? c.school_year_id, yearFilter))
      : classes.items,
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4 flex items-end gap-4">
          <div className="space-y-1.5 max-w-xs w-full">
            <Label>Filtrer par année scolaire</Label>
            <Select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
              <option value="">Toutes les années</option>
              {schoolYears.items.map((y) => (
                <option key={y.id} value={y.id}>
                  {y.name} {y.current ? "(courante)" : ""}
                </option>
              ))}
            </Select>
          </div>
        </CardContent>
      </Card>

      <CrudTable
        title="Classes"
        subtitle="Gestion des classes de l'établissement"
        resource={filtered}
        FormComponent={Form}
        newLabel="Nouvelle classe"
        canWrite={["ADMIN"]}
        columns={[
          { key: "name", header: "Nom" },
          { key: "level", header: "Niveau", render: (r) => levelName(r.level ?? r.levelId) },
          { key: "school_year", header: "Année scolaire", render: (r) => yearLabel(r.school_year ?? r.schoolYear ?? r.schoolYearId ?? r.school_year_id) },
        ]}
      />
    </div>
  );
}
