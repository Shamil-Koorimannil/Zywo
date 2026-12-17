import { useId, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";

type Props = { label: string; hint?: string; error?: string; children: (p: { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string }) => ReactNode };

export default function Field({ label, hint, error, children }: Props) {
  const id = useId();
  const note = `${id}-note`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[15px] font-medium text-indigo">{label}</label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error || hint ? note : undefined })}
      {error ? (
        <p id={note} className="mt-2 flex items-start gap-1.5 text-sm text-danger"><CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />{error}</p>
      ) : hint && <p id={note} className="mt-2 text-sm text-muted">{hint}</p>}
    </div>
  );
}
