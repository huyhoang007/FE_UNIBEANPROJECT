import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditState } from "../../store/api/apiStates";

export function useCreateState() {
  const queryClient = useQueryClient();

  const { mutate: createState, isLoading: isCreating } = useMutation({
    mutationFn: createEditState,
    onSuccess: () => {
      toast.success("New state sucessfully created");
      queryClient.invalidateQueries({ queryKey: ["states"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isCreating, createState };
}
