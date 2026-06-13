"use client";

import React, { forwardRef } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/packages/tailwindClassnameMergeLib";

interface ProfileTabProps extends React.HTMLAttributes<HTMLDivElement> {
  avatarClass?: string;
  profileNameTag?: string;
  name?: string;
  initial?: string;
}

// 1. Default Export: ProfileTab
const ProfileTab = forwardRef<HTMLDivElement, ProfileTabProps>(
  (
    {
      avatarClass,
      className,
      profileNameTag,
      name = "Unknown",
      initial,
      ...props
    },
    ref,
  ) => {
    const displayInitial =
      initial || name.trim().charAt(0).toUpperCase() || "?";

    return (
      <div
        ref={ref}
        {...props}
        className={cn(
          "flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-80",
          className,
        )}
      >
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-600 border border-blue-100 shadow-sm",
            avatarClass || "size-9 text-sm",
          )}
        >
          {displayInitial}
        </div>

        <div
          className={cn("flex flex-col min-w-0 items-start", profileNameTag)}
        >
          <p className="truncate text-sm font-semibold leading-tight text-slate-900">
            {name}
          </p>
        </div>
      </div>
    );
  },
);

ProfileTab.displayName = "ProfileTab";
export default ProfileTab;

// 2. Named Export: ProfileTabSkeleton (This fixes your build error)
export function ProfileTabSkeleton({
  avatarClass = "size-9",
  className,
  profileNameTag,
}: Partial<ProfileTabProps>) {
  return (
    <div className={cn("flex items-center gap-3 py-1", className)}>
      <Skeleton className={cn("rounded-full shrink-0", avatarClass)} />
      <div className={cn("flex flex-col gap-1.5", profileNameTag)}>
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-2.5 w-12" />
      </div>
    </div>
  );
}
