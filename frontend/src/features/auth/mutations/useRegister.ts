import { registerUser } from "@/features/auth/api/register";
import { loadMe } from "@/features/auth/queries/loadMe";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: registerUser,
    onSuccess: async () => {
      await loadMe(queryClient);
    },
  });
}
