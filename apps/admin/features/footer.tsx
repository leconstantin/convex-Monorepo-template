import { cn } from "cn";
import { siteConfig } from "@/config/site";

export default function Footer({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "text-muted-foreground flex h-17.5 flex-wrap items-center justify-center px-4 text-xs md:mb-0",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-center gap-3 gap-y-2">
        <p>© 2026</p>
        <a className="hover:underline" href="/">
          {siteConfig.name} Terms{" "}
        </a>
        <a className="hover:underline" href="/">
          Privacy Policy
        </a>
        <a className="hover:underline" href="/">
          Cookies Policy
        </a>
        <a className="hover:underline" href="/">
          Report a problem
        </a>
      </div>
    </div>
  );
}
