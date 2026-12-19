import type { Metadata } from "next";
import FormCover from "@/features/visit/cover";
import { VisitForm } from "@/features/visit/form";
export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Visitor check-in",
};

export default function VisitPage() {
  return (
    <main className="grid min-h-screen md:grid-cols-2">
      <FormCover />
      <div className="flex h-screen flex-col overflow-y-auto p-6 px-10">
        <div className="my-auto flex flex-col gap-4">
          <h1 className="text-center font-serif text-2xl font-medium tracking-tight">
            Welcome to Inyange
          </h1>
          <VisitForm />
        </div>
      </div>
    </main>
  );
}
