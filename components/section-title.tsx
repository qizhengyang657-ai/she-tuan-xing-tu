import { Badge } from "@/components/ui/badge";

export function SectionTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      <Badge className="bg-secondary text-secondary-foreground">{eyebrow}</Badge>
      <h2 className="font-display text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
      <p className="text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
