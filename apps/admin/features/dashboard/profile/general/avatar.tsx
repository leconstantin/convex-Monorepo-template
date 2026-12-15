"use client";

import { GradientAvatar } from "@outpacelabs/avatars";
import { api } from "@v1/backend/convex/_generated/api";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { useMutation } from "convex/react";
import { CameraIcon } from "lucide-react";
import type { ChangeEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";

const MAX_AVATAR_SIZE = 512 * 1024;
const NAME_PART_SEPARATOR = /\s+/u;

export function UserAvatar({
  displayName,
  userImage,
}: {
  displayName: string;
  userImage?: string;
}) {
  const updateAvatar = useMutation(api.auth.user.updateAvatar);
  const inputRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [avatarOverride, setAvatarOverride] = useState<
    string | null | undefined
  >(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const currentAvatar =
    avatarOverride === undefined ? userImage : avatarOverride;
  const initials = displayName
    .trim()
    .split(NAME_PART_SEPARATOR)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  useEffect(
    () => () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    },
    [preview]
  );

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.add({
        title: "Invalid image",
        description: "Choose an image file.",
        type: "error",
      });
      event.target.value = "";
      return;
    }
    if (file.size > MAX_AVATAR_SIZE) {
      toast.add({
        title: "Image is too large",
        description: "Choose an image smaller than 512 KB.",
        type: "error",
      });
      event.target.value = "";
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  async function saveAvatar() {
    if (!image || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      const avatar = await convertImageToBase64(image);
      await updateAvatar({ avatar });
      setAvatarOverride(avatar);
      setImage(null);
      setPreview(null);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      toast.add({
        title: "Avatar updated",
        description: "Your avatar was updated successfully.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Unable to update avatar",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function removeAvatar() {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      await updateAvatar({ avatar: null });
      setAvatarOverride(null);
      setImage(null);
      setPreview(null);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      toast.add({
        title: "Avatar removed",
        description: "Your avatar was removed.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Unable to remove avatar",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Your avatar</CardTitle>
        <CardDescription>This is your profile image</CardDescription>
        <CardAction className="relative">
          {preview || currentAvatar ? (
            <Avatar className="relative z-0 size-20">
              <AvatarImage
                alt={displayName}
                src={preview ?? currentAvatar ?? undefined}
              />
              <AvatarFallback>{initials || "USER"}</AvatarFallback>
            </Avatar>
          ) : (
            <GradientAvatar seed="07yitm4" size={80} />
          )}
          <div className="absolute right-0 bottom-0 z-10">
            <Button
              aria-label={currentAvatar ? "Change avatar" : "Add avatar"}
              className="rounded-full"
              disabled={isSubmitting}
              onClick={() => inputRef.current?.click()}
              size="icon"
              type="button"
            >
              <CameraIcon />
            </Button>
          </div>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <input
          accept="image/*"
          aria-label="Upload avatar"
          className="hidden"
          disabled={isSubmitting}
          onChange={handleChange}
          ref={inputRef}
          type="file"
        />
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          disabled={!image || isSubmitting}
          onClick={saveAvatar}
          type="button"
        >
          {isSubmitting ? "Saving..." : "Save"}
        </Button>
        {currentAvatar ? (
          <Button
            disabled={isSubmitting}
            onClick={removeAvatar}
            type="button"
            variant="destructive"
          >
            Remove avatar
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}

function convertImageToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("The selected image could not be read."));
      }
    };
    reader.onerror = () => {
      reject(
        reader.error ?? new Error("The selected image could not be read.")
      );
    };
    reader.readAsDataURL(file);
  });
}
