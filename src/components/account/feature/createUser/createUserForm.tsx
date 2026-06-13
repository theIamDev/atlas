import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/account/urls";
import { useSession } from "@/packages/auth2/client/authentication/sessionContext";
import {
  ArrowRight,
  ShieldCheck,
  Mail,
  Fingerprint,
  MapPin,
  Lock,
  Copy,
  CheckCircle2,
  X,
} from "lucide-react";

const formSchema = z.object({
  email: z.string().email("Please enter a valid work email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  middle_name: z.string().optional(),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number")
    .optional()
    .or(z.literal("")),
  supervisor_id: z.string().min(1, "Please select a reporting manager"),
  role_id: z.string().min(1, "Please assign a designation role"),
  location_id: z.string().optional(),
});

const ROLES = [
  { id: "2", name: "Admin", desc: "Full access to location" },
  { id: "4", name: "User Access", desc: "General workspace access" },
];

const CreateUserForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { callApi } = useApiContext();
  const { user } = useSession();
  const [supervisors, setSupervisors] = useState<any[]>([]);
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // NEW: State to store the backend response
  const [credentials, setCredentials] = useState<{
    username: string;
    password: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const isSuperAdmin = user?.role === "super_admin";

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      first_name: "",
      middle_name: "",
      last_name: "",
      mobile: "",
      supervisor_id: user?.id ? String(user.id) : "",
      role_id: "4",
      location_id: "",
    },
  });

  useEffect(() => {
    if (user?.id) form.setValue("supervisor_id", String(user.id));
  }, [user, form]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const supRes = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: `${apiPaths.USERAPI}?is_active=true&page_size=100`,
        });
        setSupervisors(supRes?.data || supRes?.results || []);

        if (isSuperAdmin) {
          const locRes = await callApi({
            method: "GET",
            server: "BACKEND",
            endpoint: apiPaths.LOCATIONAPI || "/api/locations",
          });
          setLocations(locRes?.data || locRes?.results || []);
        }
      } catch (e) {
        console.error("Error fetching dependencies:", e);
      }
    };
    fetchData();
  }, [callApi, isSuperAdmin]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (isSuperAdmin && !values.location_id) {
      form.setError("location_id", {
        message: "Location is mandatory for Super Admins",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await callApi({
        method: "POST",
        server: "BACKEND",
        endpoint: apiPaths.USERAPI,
        body: values,
      });

      // Show the response in the modal state
      if (response?.data) {
        setCredentials({
          username: response.data.username,
          password: response.data.password,
        });
      }

      form.reset();
    } catch (e) {
      console.error("Onboarding failed:", e);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (credentials) {
      const text = `Username: ${credentials.username}\nPassword: ${credentials.password}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-white/80 p-1 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] backdrop-blur-xl border border-white/40">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/5 blur-3xl" />
      <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative px-8 pb-10 pt-12">
        {/* SUCCESS RESPONSE MODAL */}
        {credentials && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/95 p-6 backdrop-blur-sm animate-in fade-in zoom-in duration-200">
            <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">
              <div className="mb-6 flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  User Created
                </h3>
                <p className="text-sm text-slate-500 italic mt-1">
                  Temporary Login Credentials
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                    Username
                  </p>
                  <p className="font-mono text-sm font-semibold text-blue-600">
                    {credentials.username}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                    Password
                  </p>
                  <p className="font-mono text-sm font-semibold text-slate-700">
                    {credentials.password}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <Button
                  onClick={copyToClipboard}
                  className="h-14 rounded-2xl bg-slate-900 text-white font-bold transition-all active:scale-95"
                >
                  {copied ? (
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  {copied ? "Copied to Clipboard" : "Copy Credentials"}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setCredentials(null)}
                  className="h-12 rounded-xl text-slate-400 hover:text-slate-900"
                >
                  <X className="h-4 w-4 mr-2" />
                  Close Response
                </Button>
              </div>
            </div>
          </div>
        )}

        <header className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Onboard User
            </h2>
            <p className="mt-1 text-slate-500 text-sm italic">
              You Logged in as{" "}
              <span className="font-semibold text-blue-600 capitalize">
                {user?.role?.replace("_", " ")}
              </span>
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
            <Fingerprint className="h-6 w-6" />
          </div>
        </header>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {isSuperAdmin && (
              <FormField
                control={form.control}
                name="location_id"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="ml-1 text-[11px] font-bold uppercase tracking-widest text-blue-600">
                      Primary Location (Mandatory)
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500 z-10" />
                          <SelectTrigger className="h-14 border-blue-100 bg-blue-50/30 pl-11">
                            <SelectValue placeholder="Select working branch/location" />
                          </SelectTrigger>
                        </div>
                      </FormControl>
                      <SelectContent className="rounded-2xl shadow-2xl border-slate-100">
                        {locations.map((loc) => (
                          <SelectItem key={loc.id} value={String(loc.id)}>
                            {loc.name} {loc.city ? `- ${loc.city}` : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage className="ml-1 text-xs" />
                  </FormItem>
                )}
              />
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="ml-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Official Email
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                          placeholder="email@company.com"
                          className="h-14 border-slate-100 bg-slate-50/50 pl-11 pr-4 text-base transition-all focus:bg-white focus:ring-4 focus:ring-blue-500/5"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="ml-1 text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="ml-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Default Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                          type="password"
                          placeholder="••••••••"
                          className="h-14 border-slate-100 bg-slate-50/50 pl-11 pr-4 text-base transition-all focus:bg-white focus:ring-4 focus:ring-blue-500/5"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="ml-1 text-xs" />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {["first_name", "middle_name", "last_name"].map((name) => (
                <FormField
                  key={name}
                  control={form.control}
                  name={name as any}
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="ml-1 text-[11px] font-bold uppercase text-slate-400">
                        {name.replace("_", " ")}
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder={name.split("_")[0]}
                          className="h-12 border-slate-100 bg-slate-50/50 transition-all focus:bg-white"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
              ))}
            </div>

            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel className="ml-1 text-[11px] font-bold uppercase text-slate-400">
                    Contact Number
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400 border-r pr-2 border-slate-200">
                        +91
                      </span>
                      <Input
                        placeholder="98765 43210"
                        className="h-12 border-slate-100 bg-slate-50/50 pl-16 transition-all focus:bg-white"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <hr className="border-slate-100" />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="supervisor_id"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="ml-1 text-[11px] font-bold uppercase text-slate-400">
                      Reporting Manager
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-12 border-slate-100 bg-slate-50/50">
                          <SelectValue placeholder="Assign Manager" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="rounded-2xl shadow-2xl border-slate-100">
                        {supervisors.map((s) => (
                          <SelectItem key={s.user_id} value={String(s.user_id)}>
                            {s.full_name || s.username}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="role_id"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="ml-1 text-[11px] font-bold uppercase text-slate-400">
                      Designation Access
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-12 border-slate-100 bg-slate-50/50">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="rounded-2xl shadow-2xl border-slate-100">
                        {ROLES.map((role) => (
                          <SelectItem
                            key={role.id}
                            value={role.id}
                            className="py-3"
                          >
                            <div className="flex flex-col">
                              <span className="font-semibold text-slate-700">
                                {role.name}
                              </span>
                              <span className="text-[10px] text-slate-400 uppercase tracking-tighter">
                                {role.desc}
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="group relative h-16 w-full overflow-hidden rounded-2xl bg-slate-900 text-lg font-bold text-white transition-all hover:bg-slate-800 hover:shadow-[0_20px_40px_-10px_rgba(15,23,42,0.3)] active:scale-[0.98]"
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                {loading ? "Processing..." : "Create User"}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </div>
              <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Button>

            <p className="flex items-center justify-center gap-2 text-center text-[10px] font-medium uppercase tracking-widest text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              Compliant with Data Protection Norms
            </p>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default CreateUserForm;
