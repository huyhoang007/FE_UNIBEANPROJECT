import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCampaignTypeById } from "../../../store/api/apiCampaignType";

export function useDeleteCampaignType() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteCampaignType } = useMutation({
    mutationFn: deleteCampaignTypeById,
    onSuccess: () => {
      toast.success("Thể loại chiến dịch đã được xóa thành công");
      queryClient.invalidateQueries({
        queryKey: ["campaignsType"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteCampaignType };
}
