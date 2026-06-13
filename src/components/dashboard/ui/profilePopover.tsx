import React from "react";
import Link from "next/link";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

interface ProfilePopoverProps {
  className?: string;
  trigger: React.ReactNode;
  initial: string; // Explicitly passed from parent
  username?: string;
  role?: string;
  email?: string;
}

export default function ProfilePopover({
  className,
  trigger,
  initial,
  username,
  role,
  email,
}: ProfilePopoverProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>

      <PopoverContent
        className={`${className} overflow-hidden rounded-2xl p-0`}
        align="end"
      >
        <div className="flex flex-col items-center justify-center border-b bg-slate-50/50 p-6">
          <Link
            href=""
            className="group relative mb-3 flex size-16 items-center justify-center rounded-full border border-sky-600 bg-white text-xl font-semibold text-sky-700 transition-transform hover:scale-105"
          >
            {/* Displaying the initial passed as a prop */}
            {initial}
            <span className="absolute inset-0 rounded-full bg-sky-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>

          <div className="text-center">
            <Link href="" className="block text-sm font-medium hover:underline">
              {username || "Guest"}
            </Link>
            {role && <p className="text-xs text-muted-foreground">{role}</p>}
            <p className="mt-1 text-xs text-slate-500">
              {email || "No email provided"}
            </p>
          </div>
        </div>

        <div className="flex w-full justify-end p-2">
          <Link href="/auth/logout" passHref>
            <Button
              variant="ghost"
              className="h-9 px-4 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-red-600 transition-colors"
            >
              Log Out
            </Button>
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  );
}
