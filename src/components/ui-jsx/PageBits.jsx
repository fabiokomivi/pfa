import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui-jsx/Card";
import { cn } from "@/lib/utils";

export function StatCard({ label, value, icon: Icon, tone = "primary" }) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/60 text-accent-foreground",
    success: "bg-success/15 text-success",
    warning: "bg-warning/20 text-warning-foreground",
    destructive: "bg-destructive/15 text-destructive",
  };
  return (
    <Card>
      <CardContent className="p-5 flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">{label}</div>
          <div className="text-2xl font-bold mt-1">{value}</div>
        </div>
        <div className={cn("h-11 w-11 rounded-lg grid place-items-center", tones[tone])}>
          {Icon && <Icon className="h-5 w-5" />}
        </div>
      </CardContent>
    </Card>
  );
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {actions}
    </div>
  );
}

export function EmptyState({ title = "Aucun élément", description }) {
  return (
    <Card>
      <CardContent className="p-10 text-center">
        <div className="text-lg font-medium">{title}</div>
        {description && <div className="text-sm text-muted-foreground mt-1">{description}</div>}
      </CardContent>
    </Card>
  );
}

export function SectionCard({ title, children, action }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{title}</CardTitle>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
