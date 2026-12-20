import { logoutUser } from "@/features/auth/api/logout";
import { authKeys } from "@/features/auth/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.setQueryData(authKeys.me, null);
    },
  });
}
