import { ConvexError } from "convex/values";
import { toast } from "@/components/ui/toast";

export function handleMutationError(
  error: unknown,
  defaultMessage = "An error occurred"
) {
  console.error(error);
  let message = defaultMessage;

  if (error instanceof ConvexError) {
    message = error.data.message || defaultMessage;
  } else if (error instanceof Error) {
    ({ message } = error);
  }

  toast.add({
    title: "Action failed",
    type: "error",
    description: message,
  });
}
