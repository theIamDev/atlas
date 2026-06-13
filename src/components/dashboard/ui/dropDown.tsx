import React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const DropDownMenu = ({
  triggerEl,
  contentEl,
}: {
  triggerEl: React.ReactNode;
  contentEl: React.ReactNode;
}) => {
  return (
    <Popover>
      <PopoverTrigger> {triggerEl} </PopoverTrigger>
      <PopoverContent> {contentEl} </PopoverContent>
    </Popover>
  );
};

export default DropDownMenu;
