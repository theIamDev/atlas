import GreenDot from "@/components/ui/icons/greenDot";

interface OnlineTagProps {
  text?: string;
  className?: string; // Add this to resolve the TS error
}

const OnlineTag = ({ text = "Online", className = "" }: OnlineTagProps) => {
  return (
    <div
      className={`flex items-center gap-2 px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/5 border border-emerald-500/20 w-fit ${className}`}
    >
      <div className="relative flex h-2 w-2">
        {/* Breathing Animation */}
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400/90">
        {text}
      </span>
    </div>
  );
};

export default OnlineTag;
