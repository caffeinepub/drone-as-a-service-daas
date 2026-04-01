import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitInquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (params: {
      industry: string;
      assetSize: string;
      name: string;
      email: string;
      phone: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitInquiry(
        params.industry,
        params.assetSize,
        params.name,
        params.email,
        params.phone,
        null,
      );
    },
  });
}
