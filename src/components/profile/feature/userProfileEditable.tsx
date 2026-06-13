import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import React, { useState, useEffect, useCallback } from "react";
import { EditIcon, Save } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useProfile } from "./profileContext";

const UserProfileEditable = () => {
  const { toast } = useToast();
  const { profile, setProfile, loading } = useProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    mobile: "",
  });

  // Sync form data with profile
  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || "",
        email: profile.email || "",
        mobile: profile.mobile || "",
      });
    }
  }, [profile]);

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
      title: "Profile updated successfully!",
      className: "bg-green-500 text-white",
    });
    setIsEditing(false);
  }, [profile, formData, setProfile, toast]);

  const handleCancel = useCallback(() => {
    setFormData({
      full_name: profile?.full_name || "",
      email: profile?.email || "",
      mobile: profile?.mobile || "",
    });
    setIsEditing(false);
  }, [profile]);

  return (
    <Card className="shadow-none h-full">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">
          Personal Details
        </CardTitle>
        <Button
          className="bg-transparent border-0 hover:bg-transparent p-0 h-fit w-fit text-gray-500 hover:text-sky-600"
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          disabled={loading}
        >
          {isEditing ? <Save /> : <EditIcon />}
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {loading ? (
          <div className="text-center p-4">Loading...</div>
        ) : (
          ["full_name", "email", "mobile"].map((field, index) => (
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
          ))
        )}
      </CardContent>

      <CardFooter className="flex justify-end space-x-2">
        {isEditing && !loading && (
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default UserProfileEditable;
