import { useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, RotateCcw } from "lucide-react";

const SAMPLE_BRIEF = `Run email campaign for launching XDeposit, a flagship term deposit product from SuperBFSI, that gives 1 percentage point higher returns than its competitors. Announce an additional 0.25 percentage point higher returns for female senior citizens. Optimise for open rate and click rate. Don't skip emails to customers marked inactive. Include the call to action: https://superbfsi.com/xdeposit/explore/`;

interface BriefInputProps {
  onSubmit: (brief: string) => void;
  isLoading?: boolean;
}

const BriefInput = ({ onSubmit, isLoading = false }: BriefInputProps) => {
  const [brief, setBrief] = useState("");

  const wordCount = brief.trim() ? brief.trim().split(/\s+/).length : 0;

  const handleUseSample = () => {
    setBrief(SAMPLE_BRIEF);
  };

  const handleSubmit = () => {
    if (brief.trim() && !isLoading) {
      onSubmit(brief.trim());
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && brief.trim() && !isLoading) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="bezel-outer">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
        className="bezel-inner overflow-hidden"
      >
        {/* Brass top accent rule */}
        <div className="h-0.5 w-full bg-gradient-to-r from-navy via-gold/75 to-transparent" />

      <div className="p-6 sm:p-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span className="eyebrow-label text-gold">
              <span className="h-px w-5 bg-gold/70" />
              01 · Campaign Intake
            </span>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
              Campaign Brief
            </h3>
            <p className="mt-1.5 max-w-xl font-body text-sm leading-relaxed text-muted-foreground">
              Describe your objective, offer, audience constraints, and call to action in plain English.
              The multi-agent graph handles parsing, cohort splitting, and A/B copywriting.
            </p>
          </div>
          <button
            type="button"
            onClick={handleUseSample}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-foreground transition-colors hover:border-gold hover:bg-gold/20"
          >
            <FileText className="h-3.5 w-3.5 text-gold" />
            Load sample brief
          </button>
        </div>

        <div className="relative">
          <textarea
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g., Launch a term deposit product with 1% higher returns than peers, extra bonus for senior women, include inactive customers, optimize for click rate and open rate..."
            className="h-44 w-full resize-none rounded-xl border border-border bg-background/80 px-5 py-4 font-body text-sm leading-relaxed text-foreground shadow-inner placeholder:text-muted-foreground/70 transition-all focus:border-gold focus:bg-card focus:outline-none focus:ring-2 focus:ring-gold/25"
          />
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
            <span className="text-mono-num">{brief.length} chars</span>
            <span className="text-border">·</span>
            <span className="text-mono-num">{wordCount} words</span>
            <span className="hidden text-border sm:inline">·</span>
            <span className="hidden sm:inline">
              <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-foreground/80">
                Ctrl + Enter
              </kbd>{" "}
              to launch
            </span>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            {brief && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setBrief("")}
                disabled={isLoading}
                className="text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                Clear
              </Button>
            )}
            <Button
              variant="hero"
              size="sm"
              onClick={handleSubmit}
              disabled={!brief.trim() || isLoading}
              className="group min-w-[164px] justify-center font-medium shadow-sm disabled:opacity-100 disabled:border disabled:border-border disabled:bg-secondary disabled:text-muted-foreground disabled:shadow-none"
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Initializing…
                </span>
              ) : (
                <>
                  Launch Campaign
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
      </motion.div>
    </div>
  );
};

export default BriefInput;
