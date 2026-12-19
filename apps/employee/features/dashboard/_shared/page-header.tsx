import type React from "react";

export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="container mb-10 flex items-center pt-2 pb-2">
      <h1 className="text-[28px] font-medium tracking-tight">{title}</h1>
      {children}
    </header>
  );
}
