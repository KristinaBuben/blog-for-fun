import { getMe } from "@/features/auth/api/me";
import { authKeys } from "@/features/auth/queryKeys";
import { useQuery } from "@tanstack/react-query";

export function useMe() {
  return useQuery({
    queryKey: authKeys.me,
    queryFn: getMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

export function useCurrentUser() {
  const { data, isPending } = useMe();
  return { user: data ?? null, isAuthenticated: !!data, isPending };
}
