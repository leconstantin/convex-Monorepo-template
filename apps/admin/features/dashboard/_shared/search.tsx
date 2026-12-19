"use client";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@workspace/ui/components/input-group";
import { cn } from "cn";
import { SearchIcon } from "lucide-react";
import { debounce } from "nuqs";
import { type ChangeEvent, useTransition } from "react";
import { useFilters } from "@/lib/nuqs-params";

export function SearchBar({
  className,
  addon,
  placeholder,
  showIcon = true,
}: {
  className?: string;
  placeholder?: string;
  addon?: React.ReactNode;
  showIcon?: boolean;
}) {
  const [_isPending, startTransition] = useTransition();
  const [{ q }, setSearchParams] = useFilters({
    startTransition,
  });
  function handleChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const { value } = e.target;
    return setSearchParams(
      { q: value },
      {
        limitUrlUpdates: value.length ? debounce(500) : undefined,
      }
    );
  }
  return (
    <InputGroup
      className={cn(
        "md:max-w-sm",
        className
      )}
    >
      <InputGroupInput
        className="md:text-[15px]"
        onChange={handleChange}
        placeholder={placeholder || "Search..."}
        value={q || ""}
      />
      {showIcon && (
        <InputGroupAddon>
          <SearchIcon className="size-4.5" />
        </InputGroupAddon>
      )}
      {addon}
    </InputGroup>
  );
}
