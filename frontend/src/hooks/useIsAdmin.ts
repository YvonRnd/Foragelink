import { useAuth } from "../context/AuthContext";

export function useIsAdmin(): boolean {
  const { authUser } = useAuth();
  return authUser?.role === 1;
}