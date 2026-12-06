import { Plus } from "lucide-react";

type Props = {
  id: string;
  question: string;
  answer: string[];
  open: boolean;
  onToggle: () => void;
};

export function FAQItem({ id, question, answer, open, onToggle }: Props) {
  return (
    <div className="border-b border-line">
      <h3 className="text-wrap">
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-4 text-left text-[17px] font-semibold text-fg transition-colors hover:text-accent md:py-5 md:text-lg"
        >
          {question}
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
          <div className="space-y-3 pb-5 pr-12 text-[15px] leading-relaxed text-muted md:text-base">
            {answer.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
