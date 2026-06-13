"use client" // Ensure this is a Client Component

import React from "react"
import { useRouter } from "next/navigation" // Correct import for App Router
import { Button } from "@/components/ui/button" // Ensure you have this component or use a regular <button>
import CONFIG from "@/global/config"

const Unauthorized: React.FC = () => {
  const router = useRouter()

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-8 text-center">
        <h1 className="text-2xl font-semibold text-red-600">Access Denied</h1>
        <p className="mt-2 text-gray-700">
          You do not have permission to view this page.
        </p>
        <Button
          className="mt-6 w-full"
          onClick={() => router.push(CONFIG.AUTH.DEFAULT_LOGIN_REDIRECT)} // Redirect to homepage
        >
          Return to Home
        </Button>
      </div>
    </div>
  )
}

export default Unauthorized
