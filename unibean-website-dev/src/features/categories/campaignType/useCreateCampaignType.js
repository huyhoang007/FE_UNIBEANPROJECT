import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditCampaignType } from "../../../store/api/apiCampaignType";

export function useCreateCampaignType() {
  const queryClient = useQueryClient();

  const { mutate: createCampaignType, isLoading: isCreating } = useMutation({
    mutationFn: createEditCampaignType,
    onSuccess: () => {
      toast.success("Thể loại chiến dịch mới tạo thành công");
      queryClient.invalidateQueries({ queryKey: ["campaignsType"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isCreating, createCampaignType };
}
