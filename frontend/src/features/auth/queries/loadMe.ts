import type { QueryClient } from "@tanstack/react-query";
import { getMe } from "../api/me";
import { authKeys } from "../queryKeys";

export function loadMe(queryClient: QueryClient) {
  return queryClient.fetchQuery({
    queryKey: authKeys.me,
    queryFn: getMe,
    staleTime: 0,
  });
}
