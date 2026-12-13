import type { HTMLInputTypeAttribute } from "react";

const labelClass = "flex flex-col gap-1.5 text-sm font-semibold text-brand-900";
const controlClass =
  "box-border min-h-12 w-full rounded-xl border-[1.5px] border-sand-300 bg-cream px-3.5 font-[inherit] text-base font-normal text-brand-900 focus:border-brand-400 focus:outline-2 focus:outline-offset-1 focus:outline-brand-400";

type FieldProps = {
  name: string;
  label: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
};

/** Labelled text input. */
export function Field({ name, label, type = "text", autoComplete, placeholder, required }: FieldProps) {
  return (
    <label className={labelClass}>
      {label}
      <input
        className={controlClass}
        type={type}
        name={name}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
      />
    </label>
  );
}

/** Labelled select. */
export function SelectField({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <label className={labelClass}>
      {label}
      <select className={controlClass} name={name} defaultValue={options[0]}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
