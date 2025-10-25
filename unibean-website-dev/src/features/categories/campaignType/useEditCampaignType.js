import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { createEditCampaignType } from "../../../store/api/apiCampaignType";

export function useEditCampaignType() {
  const queryClient = useQueryClient();
  const { campaignTypeId } = useParams();

  const { mutate: editCampaignType, isLoading: isEditing } = useMutation({
    mutationFn: ({ newCampaignTypeData, id }) =>
      createEditCampaignType(newCampaignTypeData, id),
    onSuccess: () => {
      toast.success("Chỉnh sửa thể loại chiến dịch thành công");
      queryClient.invalidateQueries({
        queryKey: ["campaignsType"],
      });

      queryClient.refetchQueries({
        queryKey: ["campaignType"],
        specificKey: campaignTypeId,
      });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isEditing, editCampaignType };
}
