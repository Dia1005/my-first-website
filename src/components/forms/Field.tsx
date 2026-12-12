"use client";

import { forwardRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";

type BaseProps = { label: string; name: string; error?: string; hint?: string; optional?: boolean; className?: string };

function Wrapper({ label, name, error, hint, optional, className = "", children }: BaseProps & { children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <div className={className}>
      <label htmlFor={name} className="text-sm text-soft">
        {label}
        {optional && <span className="text-ash"> {t.common.optional}</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${name}-hint`} className="meta mt-2">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-[#e0606b]">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (name: string, error?: string, hint?: string) =>
  error ? `${name}-error` : hint ? `${name}-hint` : undefined;

export const TextField = forwardRef<HTMLInputElement, BaseProps & React.InputHTMLAttributes<HTMLInputElement>>(
  function TextField({ label, name, error, hint, optional, className, ...rest }, ref) {
    return (
      <Wrapper {...{ label, name, error, hint, optional, className }}>
        <input
          ref={ref}
          id={name}
          name={name}
          className="field"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(name, error, hint)}
          {...rest}
        />
      </Wrapper>
    );
  },
);

export const TextArea = forwardRef<HTMLTextAreaElement, BaseProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function TextArea({ label, name, error, hint, optional, className, ...rest }, ref) {
    return (
      <Wrapper {...{ label, name, error, hint, optional, className }}>
        <textarea
          ref={ref}
          id={name}
          name={name}
          rows={4}
          className="field resize-y"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(name, error, hint)}
          {...rest}
        />
      </Wrapper>
    );
  },
);

export const SelectField = forwardRef<HTMLSelectElement, BaseProps & React.SelectHTMLAttributes<HTMLSelectElement>>(
  function SelectField({ label, name, error, hint, optional, className, children, ...rest }, ref) {
    return (
      <Wrapper {...{ label, name, error, hint, optional, className }}>
        <select
          ref={ref}
          id={name}
          name={name}
          className="field"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(name, error, hint)}
          {...rest}
        >
          {children}
        </select>
      </Wrapper>
    );
  },
);
