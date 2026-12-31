import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, X, Mail, PauseCircle, CheckCircle2, MessageSquareText } from "lucide-react";

interface EmailVariant {
  id: string;
  label: string;
  tone: string;
  subject: string;
  preheader: string;
  body: string;
}

interface ApprovalWorkspaceProps {
  variantA: EmailVariant;
  variantB: EmailVariant;
  onApprove: (notes?: string) => void;
  onReject: (notes: string) => void;
  isLoading?: boolean;
}

const VariantCard = ({
  variant,
  selected,
  onSelect,
  index,
}: {
  variant: EmailVariant;
  selected: boolean;
  onSelect: () => void;
  index: number;
}) => (
  <motion.button
    type="button"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    onClick={onSelect}
    className={`group relative flex w-full flex-col overflow-hidden rounded-xl border bg-card text-left transition-all duration-300 ${
      selected
        ? "border-gold/70 ring-2 ring-gold/30 shadow-[0_14px_34px_-16px_hsl(222_36%_11%_/_0.2)]"
        : "border-border shadow-[0_1px_2px_0_hsl(222_36%_11%_/_0.04)] hover:border-foreground/25 hover:shadow-[0_10px_28px_-14px_hsl(222_36%_11%_/_0.14)]"
    }`}
  >
    {/* Top brass accent line on selection */}
    <div
      className={`h-0.5 w-full transition-colors duration-300 ${
        selected ? "bg-gold" : "bg-border/60 group-hover:bg-foreground/20"
      }`}
    />

    {/* Email proof chrome header */}
    <div className="flex items-center justify-between border-b border-border/70 bg-secondary/45 px-5 py-3.5">
      <div className="flex items-center gap-2.5">
        <div
          className={`flex h-7 w-7 items-center justify-center rounded-md border transition-colors ${
            selected
              ? "border-gold/40 bg-gold/15 text-gold"
              : "border-border bg-card text-muted-foreground"
          }`}
        >
          <Mail className="h-3.5 w-3.5" />
        </div>
        <div>
          <span className="block font-body text-sm font-semibold text-foreground leading-tight">
            {variant.label}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Proof · {variant.id.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="badge-status border border-border bg-card text-muted-foreground">
          {variant.tone}
        </span>
        {selected && (
          <motion.span
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold text-navy"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
          </motion.span>
        )}
      </div>
    </div>

    {/* Envelope metadata */}
    <div className="divide-y divide-border/60 px-5 text-sm">
      <div className="py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Subject Line
        </span>
        <p className="mt-1 font-display text-base font-semibold leading-snug text-foreground">
          {variant.subject}
        </p>
      </div>
      <div className="py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Preheader
        </span>
        <p className="mt-0.5 font-body text-xs text-muted-foreground">{variant.preheader}</p>
      </div>
    </div>

    {/* Body stationery inset */}
    <div className="flex-1 px-5 pb-5 pt-2">
      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        Message Body
      </span>
      <div className="rounded-lg border border-border/80 bg-background/85 p-4">
        <p className="whitespace-pre-wrap font-body text-sm leading-relaxed text-foreground/90">
          {variant.body}
        </p>
      </div>
    </div>
  </motion.button>
);

const ApprovalWorkspace = ({
  variantA,
  variantB,
  onApprove,
  onReject,
  isLoading,
}: ApprovalWorkspaceProps) => {
  const [selectedVariant, setSelectedVariant] = useState<string | null>(variantA.id);
  const [notes, setNotes] = useState("");

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Editorial interrupt header */}
      <div className="flex flex-col gap-3 border-b border-border/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow-label text-gold">
            <PauseCircle className="h-3.5 w-3.5" />
            Human-in-the-Loop Gate
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">
            Approval Required
          </h3>
          <p className="mt-1 font-body text-sm text-muted-foreground">
            Graph execution is paused at checkpoint. Inspect both proofs before releasing to the scheduler.
          </p>
        </div>
        <span className="badge-pending self-start sm:self-auto">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
          </span>
          Awaiting Review
        </span>
      </div>

      {/* Proof cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <VariantCard
          variant={variantA}
          selected={selectedVariant === variantA.id}
          onSelect={() => setSelectedVariant(variantA.id)}
          index={0}
        />
        <VariantCard
          variant={variantB}
          selected={selectedVariant === variantB.id}
          onSelect={() => setSelectedVariant(variantB.id)}
          index={1}
        />
      </div>

      {/* Reviewer Notes + Decision Dock */}
      <div className="card-elevated overflow-hidden">
        <div className="p-5 sm:p-6">
          <div className="mb-2.5 flex items-center justify-between">
            <label
              htmlFor="reviewer-notes"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              <MessageSquareText className="h-3.5 w-3.5 text-gold" />
              Reviewer Audit Notes
            </label>
            <span className="font-mono text-[10px] text-muted-foreground/80">
              Saved to approvals log
            </span>
          </div>
          <textarea
            id="reviewer-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional compliance feedback, tone edits, or rationale for regeneration…"
            className="h-24 w-full resize-none rounded-lg border border-border bg-background/80 px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/70 transition-all focus:border-gold focus:bg-card focus:outline-none focus:ring-2 focus:ring-gold/25"
          />
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-border/70 bg-secondary/45 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="font-mono text-[11px] text-muted-foreground">
            {selectedVariant
              ? `Focused proof: Variant ${selectedVariant.toUpperCase()}`
              : "Click a proof card to inspect"}
          </span>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <Button
              variant="reject"
              onClick={() => onReject(notes)}
              disabled={isLoading}
              className="w-full sm:w-auto"
            >
              <X className="mr-1.5 h-4 w-4" />
              Reject &amp; Regenerate
            </Button>
            <Button
              variant="approve"
              onClick={() => onApprove(notes)}
              disabled={isLoading}
              className="w-full sm:w-auto"
            >
              <Check className="mr-1.5 h-4 w-4" />
              Approve &amp; Schedule
            </Button>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ApprovalWorkspace;
