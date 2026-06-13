import ApiClient from "@/packages/apiServices/apiClient";
import { apiPaths } from "../urls";

export async function login_service(username: string, password: string) {
  try {
    const response = await ApiClient.post(apiPaths.LOGIN, "FRONTEND", {
      username,
      password,
    });
    if (!response) return false;
    switch (response.status) {
      case 200:
        return true;
      case 401:
        return false;
      default:
        return false;
    }
  } catch (error: any) {
    console.error("Login error:", error);
    return { status: "error" };
  }
}

export async function logout_service() {
  try {
    const response = await ApiClient.post(apiPaths.LOGOUT, "FRONTEND", {});

    if (!response) return false;
    switch (response.status) {
      case 200:
        return true;
      case 401:
        return false;
      default:
        return false;
    }
  } catch (error: any) {
    console.error("Logout error:", error);
    return { status: "error" };
  }
}
