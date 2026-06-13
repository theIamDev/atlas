import React, { useState } from "react";
import { UserPlus, Sparkles, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import CreateUserForm from "./createUserForm";

const CreateUserFormModal = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {/* The "Hero" Trigger: Using a subtle gradient border and lift effect */}
        <Button className="relative group h-11 px-6 bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-all duration-300 hover:shadow-[0_10px_20px_-5px_rgba(0,0,0,0.2)] active:scale-95">
          <div className="flex items-center gap-2.5">
            <UserPlus className="w-4 h-4 transition-transform group-hover:rotate-12" />
            <span className="font-medium tracking-tight">Add Member</span>
          </div>
          {/* Subtle glow effect on hover */}
          <div className="absolute inset-0 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </Button>
      </DialogTrigger>

      <DialogContent
        className="sm:max-w-[600px] p-0 gap-0 bg-transparent border-none shadow-none focus:outline-none"
        style={{ backdropFilter: "none" }} // We handle the blur inside the wrapper
      >
        {/* The Glass Wrapper: This creates the "Floating Surface" effect */}
        <div className="relative overflow-hidden rounded-[2rem] bg-white backdrop-blur-2xl border border-white/40 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)]">
          {/* Animated Ambient Light Background */}
          <div className="absolute -top-24 -left-24 h-64 w-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none animate-pulse" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="px-2 pb-2">
            <div className="max-h-[85vh] overflow-y-auto px-6 py-4 custom-scrollbar">
              <CreateUserForm onSuccess={() => setOpen(false)} />
            </div>
          </div>

          {/* Bottom Footer Accent */}
          <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateUserFormModal;
