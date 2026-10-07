import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { setAuthToken, setUnauthorizedHandler } from "@/services/api";
import {
  clearStoredToken,
  getStoredToken,
  storeToken,
} from "@/services/session";

type AuthContextValue = {
  token: string | null;
  isLoading: boolean;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getStoredToken().then((stored) => {
      if (!active) return;
      setAuthToken(stored);
      setToken(stored);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (newToken: string) => {
    await storeToken(newToken);
    setAuthToken(newToken);
    setToken(newToken);
  }, []);

  const signOut = useCallback(async () => {
    await clearStoredToken();
    setAuthToken(null);
    setToken(null);
  }, []);

  // An expired or revoked token sends the user back to the logged-out stack.
  useEffect(() => {
    setUnauthorizedHandler(signOut);
    return () => setUnauthorizedHandler(null);
  }, [signOut]);

  const value = useMemo(
    () => ({ token, isLoading, signIn, signOut }),
    [token, isLoading, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
