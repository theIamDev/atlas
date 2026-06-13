"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import CustomFormField from "@/components/dashboard/ui/customFormField";
import { FormFieldType } from "@/components/dashboard/library/formFieldEnum";
import { SelectItem } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { useSession } from "@/packages/auth2/client/authentication/sessionContext";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/lead/urls";

export const CreateLeadFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  contact: z.string().min(10, "Phone number must be at least 10 digits"),
  lead_type: z.string().optional(),
  query: z.string().optional(),
  interested_in: z.string().min(10),
  assigned_to: z.string().min(1, "Assigned To is required"),
  product_code: z.string().optional(),
  product_type: z.string().optional(),
  source: z.string().optional().default("direct"),
  priority: z.enum(["cold", "warm", "hot"]),
});

const CreateLeadForm = () => {
  const { user } = useSession();
  const { toast } = useToast();
  const { callApi } = useApiContext();

  const form = useForm<z.infer<typeof CreateLeadFormSchema>>({
    resolver: zodResolver(CreateLeadFormSchema),
    defaultValues: {
      name: "",
      email: "",
      contact: "",
      lead_type: "",
      query: "",
      interested_in: "",
      assigned_to: user?.id ? user.id.toString() : "",
      product_code: "",
      product_type: "",
      priority: "cold",
    },
  });

  const [users, setUsers] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    const fetchActiveEmployees = async () => {
      try {
        const result = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: apiPaths.LEAD_USER,
        });

        if (result?.data) {
          const formattedUsers = result.data.map((user: any) => ({
            id: user.user_id,
            name: user.full_name,
          }));
          setUsers(formattedUsers);
        } else {
          toast({
            title: "Error fetching users",
            variant: "destructive",
            description: "Could not load active employees.",
          });
        }
      } catch (error) {
        console.error("Error fetching employees:", error);
        toast({
          title: "Error",
          variant: "destructive",
          description: "Failed to fetch active employees.",
        });
      }
    };
    if (user) {
      fetchActiveEmployees();
    }
  }, [toast, user, callApi]);

  async function onSubmit(values: z.infer<typeof CreateLeadFormSchema>) {
    const leadData = {
      ...values,
      source: values.source ?? "Lead Form",
    };

    try {
      const result = await callApi({
        method: "POST",
        server: "BACKEND",
        endpoint: apiPaths.LEAD_V1,
        body: {
          leadlist: [leadData],
          metadata: {
            sourcename: "crm",
            loadtype: "manual entry",
          },
        },
      });
      const lead_id = result?.data ?? null;
      if (lead_id) {
        toast({
          title: "Lead created successfully",
          description: `LeadId: ${lead_id}`,
        });
      } else {
        toast({
          title: "Something went wrong",
          variant: "destructive",
          description: "Please try again later or contact the administrator.",
        });
      }
    } catch (error) {
      console.error("Error creating lead:", error);
    } finally {
      form.reset();
    }
  }

  if (!user) {
    return <p className="text-center text-gray-600">Loading user data...</p>;
  }

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Create Lead</h2>
      <p className="text-gray-600 mb-6">
        Fill out the details to create a new lead.
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.INPUT}
              name="name"
              label="Name"
              placeholder="Enter full name"
            />
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.INPUT}
              name="email"
              label="Email"
              placeholder="Enter a valid email"
            />
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.PHONE}
              name="contact"
              label="Phone Number"
              placeholder="Enter phone number"
            />
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.INPUT}
              name="lead_type"
              label="Lead Type"
              placeholder="Specify lead type"
            />
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.INPUT}
              name="query"
              label="Query"
              placeholder="Provide details"
            />
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.SELECT}
              name="assigned_to"
              label="Assigned to"
              placeholder="Select team member"
            >
              {users.map((user) => (
                <SelectItem key={user.id} value={user.id.toString()}>
                  {user.name}
                </SelectItem>
              ))}
            </CustomFormField>
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.INPUT}
              name="product_code"
              label="Product Code"
              placeholder="Enter the product code"
            />
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.INPUT}
              name="product_type"
              label="Product Type"
              placeholder="Enter the product type"
            />
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.SELECT}
              name="priority"
              label="Priority"
              placeholder="Select priority"
            >
              <SelectItem key="cold" value="cold">
                <div className="flex items-center">
                  <span className="w-4 h-4 bg-blue-500 rounded-full mr-2"></span>
                  Cold
                </div>
              </SelectItem>
              <SelectItem key="warm" value="warm">
                <div className="flex items-center">
                  <span className="w-4 h-4 bg-yellow-500 rounded-full mr-2"></span>
                  Warm
                </div>
              </SelectItem>
              <SelectItem key="hot" value="hot">
                <div className="flex items-center">
                  <span className="w-4 h-4 bg-red-500 rounded-full mr-2"></span>
                  Hot
                </div>
              </SelectItem>
            </CustomFormField>
          </div>

          <CustomFormField
            control={form.control}
            fieldType={FormFieldType.TEXTAREA}
            name="interested_in"
            label="Interested In"
            placeholder="Provide details on lead's interest"
            rows={2}
          />

          <Button
            type="submit"
            className="w-full sm:w-auto bg-sky-600 border border-sky-600 text-white hover:bg-sky-700 px-6 py-3 text-lg rounded-md"
          >
            Create Lead
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default CreateLeadForm;
