import React from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center"
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  const alignment =
    align === "center"
      ? "text-center items-center"
      : "text-left items-start";

  return (
    <div className={`flex flex-col gap-2 ${alignment}`}>
      {eyebrow && <span className="badge">{eyebrow}</span>}
      <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm text-slate-600">{subtitle}</p>
      )}
    </div>
  );
}


