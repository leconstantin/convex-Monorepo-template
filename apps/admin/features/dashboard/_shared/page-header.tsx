import type React from "react";

export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    // <header className="bg-background sticky top-0 z-50 flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
    //   <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
    //     <SidebarTrigger className="-ml-1" />
    //     <Separator
    //       className="mx-2 h-4 data-vertical:self-auto"
    //       orientation="vertical"
    //     />
    //     <h1 className="text-base font-medium">{title}</h1>
    //   </div>
    // </header>
    <header className="flex items-center px-4 pt-2 pb-6 lg:py-8">
      <h1 className="text-[28px] font-medium tracking-tight">{title}</h1>
      {children}
    </header>
  );
}
