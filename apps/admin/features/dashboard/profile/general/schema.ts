import * as z from "zod";

export const displayNameFormSchema = z.object({
  name: z.string().min(3).max(32),
});
export type TDisplayNameFormValues = z.infer<typeof displayNameFormSchema>;

export const emailFormSchema = z.object({
  email: z.email(),
});
export type TEmailFormValues = z.infer<typeof emailFormSchema>;

export const deleteUserFormSchema = z.object({
  title: z
    .string()
    .min(1, { message: "Please type 'delete my account' to confirm." })
    .refine((val) => val.trim().toLowerCase() === "delete my account", {
      message: "You must type exactly: delete my account",
    }),
});
export type TDeleteUserFormValues = z.infer<typeof deleteUserFormSchema>;

export const userProfileformSchema = z.object({
  displayName: z.string().min(3, "Display name must be at least 3 characters."),
});

export type TUserProfileFormValues = z.infer<typeof userProfileformSchema>;
