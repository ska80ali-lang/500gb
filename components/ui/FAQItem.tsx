import { Plus } from "lucide-react";

type Props = {
  id: string;
  number: number;
  question: string;
  answer: string[];
  open: boolean;
  onToggle: () => void;
};

export function FAQItem({ id, number, question, answer, open, onToggle }: Props) {
  return (
    <div
      className={`rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 ${
        open ? "border-accent/40 shadow-[0_12px_32px_-16px_rgb(0_113_227/0.35)]" : "border-line shadow-[0_1px_2px_rgb(0_0_0/0.04)] hover:border-line-2"
      }`}
    >
      <h3 className="text-wrap">
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center gap-3 px-4 py-4 text-left text-[16px] font-semibold text-fg md:gap-4 md:px-6 md:py-5 md:text-lg"
        >
          <span
            aria-hidden
            className={`grid size-8 shrink-0 place-items-center rounded-lg text-[13px] font-bold tabular-nums transition-colors md:size-9 ${open ? "bg-accent text-white" : "bg-accent-soft text-accent"}`}
          >
            {String(number).padStart(2, "0")}
          </span>
          <span className="flex-1">{question}</span>
          <span
            aria-hidden
            className={`grid size-8 shrink-0 place-items-center rounded-full border border-line-2 transition-[transform,background-color] duration-300 ${open ? "rotate-45 bg-accent text-white border-accent" : "text-muted"}`}
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <div className="space-y-3 pb-5 pl-[3.75rem] pr-5 text-[15px] leading-relaxed text-muted md:pb-6 md:pl-[4.75rem] md:pr-14 md:text-base">
            {answer.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
