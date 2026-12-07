import { loginUser } from "@/features/auth/api/login";
import { useMutation } from "@tanstack/react-query";

export function useLogin() {
  return useMutation({
    mutationFn: loginUser,
  });
}
