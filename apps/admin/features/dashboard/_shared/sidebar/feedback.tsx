import { Button } from "@workspace/ui/components/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Field, FieldGroup } from "@workspace/ui/components/field";
import { Label } from "@workspace/ui/components/label";
import { Textarea } from "@workspace/ui/components/textarea";

export function FeedbackDialog({
  onOpenChange,
  open,
}: {
  onOpenChange: (open: boolean) => void;
  open: boolean;
}) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="sm:max-w-sm md:max-w-lg">
        <DialogHeader>
          <DialogTitle>Share feedback</DialogTitle>
          <DialogDescription>
            Need help instead? Open a ticket
          </DialogDescription>
        </DialogHeader>
        <form>
          <FieldGroup>
            <Field>
              <Label className="sr-only" htmlFor="feedback">
                Feedback
              </Label>
              <Textarea
                className="min-h-30 resize-none"
                id="feedback"
                name="feedback"
                placeholder="Your thoughts, feedback, ideas or suggestions"
              />
            </Field>
          </FieldGroup>
        </form>

        <DialogFooter>
          <Button type="submit">Send</Button>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
