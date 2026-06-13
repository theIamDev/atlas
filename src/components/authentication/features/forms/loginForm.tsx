"use client";

import { z } from "zod";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation"; // Add usePathname
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import InputField from "@/components/authentication/ui/inputField";
import CONFIG from "@/global/config";
import { LockKeyhole, PersonIcon } from "@/components/ui/icons";
import Link from "next/link";
import { login_service } from "@/components/authentication/features/authObject";

// Schema definition
const loginFormSchema = z.object({
  username: z.string().min(1, { message: "Username cannot be empty" }),
  password: z.string().min(1, { message: "Password cannot be empty" }),
});

interface LoginFormProps {
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const LoginForm: React.FC<LoginFormProps> = ({ setIsLoading }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  useEffect(() => {
    setIsLoading(false);
  }, [pathname, searchParams]);

  const redirectPath =
    searchParams.get("redirect") || CONFIG.AUTH.DEFAULT_LOGIN_REDIRECT;
  const [message, setMessage] = useState({ status: "", message: "" });

  const Loginform = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const {
    formState: { errors },
  } = Loginform;

  async function onSubmit(values: z.infer<typeof loginFormSchema>) {
    setIsLoading(true);
    const loginResponse = await login_service(values.username, values.password);
    if (loginResponse) {
      Loginform.reset();
      router.push(redirectPath);
    } else {
      setMessage({
        status: "failed",
        message: "Username or password is incorrect",
      });
      setIsLoading(false);
    }
  }

  return (
    <div>
      <Form {...Loginform}>
        <form
          onSubmit={Loginform.handleSubmit(onSubmit)}
          className="w-full text-sm"
        >
          <div className="space-y-4">
            <InputField
              placeholder="username"
              field={Loginform.register("username")}
              icon={<PersonIcon size={16} />}
            />
            {errors.username && (
              <p className="text-red-600 text-xs mt-1">
                {errors.username.message}
              </p>
            )}

            <InputField
              placeholder="password"
              field={Loginform.register("password")}
              isPassword={true}
              icon={<LockKeyhole size={18} fill="gray" stroke="white" />}
            />
            {errors.password && (
              <p className="text-red-600 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
            {message.message && (
              <div className="relative py-4">
                <div
                  className={`absolute inset-x-0 top-1/2 transform -translate-y-1/2 flex justify-center items-center space-x-2 p-4 rounded-lg ${
                    message.status === "failed"
                      ? " text-red-600"
                      : " text-green-600"
                  }`}
                >
                  <span className="font-medium">{message.message}</span>
                </div>
              </div>
            )}
          </div>
          <Button
            type="submit"
            className="py-6 h-5 w-full bg-blue-500 hover:bg-primary-hover rounded-md text-lg mt-6 uppercase font-medium"
          >
            Log in
          </Button>
          <p className="mt-2 text-gray-600 text-center">
            Forgot your password?{" "}
            <Link href="#" className="text-indigo-600 font-medium">
              Reset
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
};

export default LoginForm;
