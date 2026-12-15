"use client";
import { api } from "@v1/backend/convex/_generated/api";
import { useQuery } from "convex-helpers/react/cache";
import { UserAvatar } from "./avatar";
import { DeleteAccount } from "./delete";
import { UserEmail } from "./email";
import { UserProfile } from "./name";

export function GeneralSettings() {
  const subscriptionUser = useQuery(api.auth.user.getCurrentUser);
  if (subscriptionUser === undefined || subscriptionUser === null) {
    return null;
  }
  return (
    <div className="flex w-full flex-col gap-6">
      <UserAvatar
        displayName={subscriptionUser.name}
        userImage={subscriptionUser.image ?? undefined}
      />
      <UserProfile displayName={subscriptionUser.name} />
      <UserEmail email={subscriptionUser.email} />
      <DeleteAccount subscriptionUser={subscriptionUser} />
    </div>
  );
}
