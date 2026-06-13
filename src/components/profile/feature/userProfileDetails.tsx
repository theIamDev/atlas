import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy } from "@/components/ui/icons";
import { useProfile } from "./profileContext";
import React, { useEffect, useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EditIcon, Save } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const EmployeeDetails = () => {
  const { toast } = useToast();
  const { profile, setProfile, loading } = useProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleSave = useCallback(() => {
    if (!profile) return;
    setProfile({ ...profile, ...formData });
    toast({
      title: "Employee details updated successfully!",
      className: "bg-green-500 text-white",
    });
    setIsEditing(false);
  }, [profile, formData, setProfile, toast]);

  const handleCancel = useCallback(() => {
    setIsEditing(false);
  }, [profile]);

  return (
    <Card className="shadow-none h-full">
      <CardHeader className="flex-row items-center justify-between">
        <div className="flex gap-2 items-center">
          <CardTitle className="text-lg font-semibold">
            Employee Details
          </CardTitle>
          <Badge className="text-xs bg-green-600 font-normal text-gray-100">
            Active
          </Badge>
        </div>
        <h6 className="font-semibold">
          EMP <span className="text-sky-600">020040</span>
          <button className="ml-2">
            <Copy color="gray" size={16} />
          </button>
        </h6>
      </CardHeader>

      <CardContent className="space-y-4">
        {["name", "email", "phone", "address"].map((field, index) => (
          <div key={index} className="flex flex-col space-y-2">
            <label htmlFor={field} className="text-sm font-medium capitalize">
              {field.replace("_", " ")}
            </label>
            <Input
              id={field}
              name={field}
              value={formData[field as keyof typeof formData]}
              onChange={handleInputChange}
              disabled={!isEditing}
              placeholder={`Enter ${field.replace("_", " ")}`}
            />
          </div>
        ))}
      </CardContent>

      <CardFooter className="flex justify-end space-x-2">
        <Button
          className="bg-transparent border-0 hover:bg-transparent p-0 h-fit w-fit text-gray-500 hover:text-sky-600"
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          disabled={loading}
        >
          {isEditing ? <Save /> : <EditIcon />}
        </Button>
        {isEditing && (
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default EmployeeDetails;
