import { motion } from "framer-motion";
import { Package, Star, Tag, MousePointerClick, Palette } from "lucide-react";

interface ParsedBriefData {
  product: string;
  usp: string;
  offer: string;
  cta: string;
  tone: string;
}

interface ParsedBriefProps {
  data: ParsedBriefData;
}

const fields = [
  { key: "product", label: "Product", icon: Package },
  { key: "usp", label: "USP", icon: Star },
  { key: "offer", label: "Offer", icon: Tag },
  { key: "cta", label: "CTA", icon: MousePointerClick },
  { key: "tone", label: "Tone", icon: Palette },
] as const;

const ParsedBrief = ({ data }: ParsedBriefProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card-elevated overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-3.5">
        <h3 className="font-display text-base font-semibold text-foreground">Parsed Brief</h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          node: parse
        </span>
      </div>
      <div className="divide-y divide-border/60">
        {fields.map(({ key, label, icon: Icon }) => (
          <div key={key} className="flex items-start gap-3 px-5 py-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border/80 bg-secondary/70">
              <Icon className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                {label}
              </span>
              <p className="mt-0.5 break-words font-body text-sm leading-snug text-foreground">
                {data[key]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ParsedBrief;
