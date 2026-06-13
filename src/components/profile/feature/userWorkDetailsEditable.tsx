import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { Copy, EditIcon, Save } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const UserWorkDetailsEditable = () => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
  };

  const handleSave = () => {
    toast({
      title: "Profile updated successfully!",
      className: "bg-green-500 text-white",
    });
  };

  const handleEditToggle = () => {
    if (isEditing) {
      handleSave();
    } else {
    }
    setIsEditing(!isEditing);
  };

  return (
    <Card className="shadow-none h-full">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg font-semibold">Work Details</CardTitle>
        <div className="flex gap-4 items-center justify-between">
          <h6 className="font-semibold">
            EMP <span className="text-sky-600 ">020040</span>{" "}
            <button className="ml-2">
              <Copy color="gray" size={16} />
            </button>
          </h6>
          <Button
            className="bg-transparent border-0 hover:bg-transparent p-0 h-fit w-fit text-gray-500 hover:text-sky-600"
            onClick={handleEditToggle}
          >
            {isEditing ? <Save /> : <EditIcon />}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col space-y-2">
          <label htmlFor="status" className="text-sm font-medium">
            Status
          </label>
          <Input
            id="status"
            name="status"
            value=""
            onChange={handleInputChange}
            disabled={!isEditing}
            placeholder="Employee Status (e.g., Active)"
          />
        </div>
        <div className="flex flex-col space-y-2">
          <label htmlFor="teamId" className="text-sm font-medium">
            Team ID
          </label>
        </div>
        <div className="flex flex-col space-y-2">
          <label htmlFor="role" className="text-sm font-medium">
            Role
          </label>
        </div>
        <div className="flex flex-col space-y-2">
          <label htmlFor="date_joined" className="text-sm font-medium">
            Date Joined
          </label>
        </div>
      </CardContent>
      <CardFooter className="text-right">
        {isEditing && (
          <Button
            variant="secondary"
            onClick={() => {
              setIsEditing(false);
            }}
          >
            Cancel
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default UserWorkDetailsEditable;
