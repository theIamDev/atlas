"use client";

import { useState, Suspense } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import LoginForm from "@/components/authentication/features/forms/loginForm";
import LoadingOverlay from "@/components/ui/loadingOverlay";

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      {isLoading && <LoadingOverlay />}
      <Card className="gap-4 flex flex-col items-center justify-center border-0 md:border shadow-none">
        <CardHeader className="pb-2">
          <Image
            src={"/pin-code(1).svg"}
            alt="Logo"
            width={60}
            height={60}
            className="object-cover md:mx-auto"
          />
        </CardHeader>

        <CardContent className="pt-0">
          <CardTitle className="text-center font-medium md:text-xl text-lg text-gray-600">
            LOGIN
          </CardTitle>
          <p className="text-gray-500 text-sm mb-8">
            You must be a member to access the CRM
          </p>
          <Suspense fallback={<LoadingOverlay />}>
            <LoginForm setIsLoading={setIsLoading} />
          </Suspense>
        </CardContent>

        <CardFooter>
          <p className="mt-auto text-slate-400 text-sm text-center">
            © 2024-2025
          </p>
        </CardFooter>
      </Card>
    </>
  );
};

export default Login;
