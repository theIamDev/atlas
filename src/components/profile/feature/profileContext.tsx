import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useSession } from "@/packages/auth2/client/authentication/sessionContext";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "../url";

// Profile type
interface Profile {
  user_id: number;
  full_name: string;
  email: string;
  mobile: string;
}

// Context value type
interface ProfileContextType {
  profile: Profile | null;
  loading: boolean;
  setProfile: (profile: Profile | null) => void;
}

// Create Context with default value
const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

// Provider Props
interface ProfileProviderProps {
  children: ReactNode;
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({
  children,
}) => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { user } = useSession();
  const { callApi } = useApiContext();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (!user?.id) return;

        const res = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: `${apiPaths.USER}?id=${user.id}`,
        });

        if (res?.body?.user) {
          setProfile(res.body.user);
        }
      } catch (error) {
        console.error("Failed to fetch profile data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.id, callApi]);

  return (
    <ProfileContext.Provider value={{ profile, loading, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

// Custom Hook for using Profile Context
export const useProfile = (): ProfileContextType => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
};
