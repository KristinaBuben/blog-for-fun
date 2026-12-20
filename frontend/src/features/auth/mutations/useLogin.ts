import { loginUser } from "@/features/auth/api/login";
import { loadMe } from "@/features/auth/queries/loadMe";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: loginUser,
    onSuccess: async () => {
      await loadMe(queryClient);
    },
  });
}
