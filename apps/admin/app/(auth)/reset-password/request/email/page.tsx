import { Button } from "@workspace/ui/components/button";
import { InboxIcon } from "lucide-react";
import type { Metadata } from "next";
import Footer from "@/features/footer";
export const metadata: Metadata = {
  title: "Check email for instructions",
};
interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function InstructionEmailPage({ searchParams }: Props) {
  const value = (await searchParams).email;
  const email = Array.isArray(value) ? (value[0] ?? "") : (value ?? "");

  return (
    <div className="flex min-h-dvh w-full flex-col py-12">
      <div className="m-auto flex w-full max-w-100 flex-col items-center gap-8 px-4">
        <div className="bg-muted flex items-center justify-center rounded-xl p-2.5">
          <InboxIcon className="text-muted-foreground size-4" />
        </div>
        <div className="flex flex-col gap-1 text-center">
          <h1 className="font-medium">Check your email</h1>
          <p className="text-muted-foreground">
            Check <span className="text-foreground font-medium">{email} </span>{" "}
            for instructions to reset your password.
          </p>
        </div>

        <Button
          className="text-muted-foreground"
          nativeButton={false}
          render={
            <a
              href={`https://mail.google.com/mail/u/?authuser=${encodeURIComponent(email)}#search/from%3A%40template%20in%3Aanywhere`}
              rel="noopener"
              target="_blank"
            >
              <svg
                className="size-4"
                viewBox="52 42 88 66"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>Gmail</title>
                <path
                  d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"
                  fill="#4285f4"
                />
                <path
                  d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"
                  fill="#34a853"
                />
                <path
                  d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"
                  fill="#fbbc04"
                />
                <path d="M72 74V48l24 18 24-18v26L96 92" fill="#ea4335" />
                <path
                  d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"
                  fill="#c5221f"
                />
              </svg>
              Open Gmail
            </a>
          }
          variant={"ghost"}
        />

        <Footer />
      </div>
    </div>
  );
}
