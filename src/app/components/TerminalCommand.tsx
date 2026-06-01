import { useState } from "react";
import { motion } from "motion/react";
import { Copy, Check } from "lucide-react";

interface TerminalCommandProps {
  command: string;
  output?: string;
  showPrompt?: boolean;
}

export function TerminalCommand({ command, output, showPrompt = true }: TerminalCommandProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-border bg-[#1a1f2e] shadow-2xl">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 bg-[#0d111b] border-b border-border/50">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f]" />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCopy}
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs sm:text-sm transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Terminal Body */}
      <div className="p-3 sm:p-4 font-mono text-xs sm:text-sm overflow-x-auto custom-scrollbar">
        <div className="flex items-start gap-2 min-w-max">
          {showPrompt && <span className="text-success select-none">$</span>}
          <code className="text-foreground whitespace-pre-wrap break-all sm:break-normal">{command}</code>
        </div>

        {output && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mt-2 sm:mt-3 text-muted-foreground whitespace-pre-wrap"
          >
            {output}
          </motion.div>
        )}
      </div>
    </div>
  );
}
