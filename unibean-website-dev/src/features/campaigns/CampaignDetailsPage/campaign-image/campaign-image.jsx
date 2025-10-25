import { Avatar } from "antd";
import imgDefaultCampaign from "../../../../assets/images/campaign.png";
import { useImageValidity } from "../../../../utils/helpers";
import { useCampaignDetails } from "../useCampaignDetails";
import "./campaign-image.scss";

function CampaignImage() {
    const campaignDefaultImages = imgDefaultCampaign;
    const { isLoading, campaign } = useCampaignDetails();
    const campaignImage = campaign && campaign.image;
    const isValidImages = useImageValidity(campaign, campaignImage);

    if (isLoading) return;

    return (
        <div className="campaign-details-avatar">
            <Avatar.Group>
                <Avatar
                    className="campaign-details-avatar-img"
                    shape="square"
                    src={isValidImages.find(image => true) ? campaignImage : campaignDefaultImages}
                />
            </Avatar.Group>
        </div>
    );
};

export default CampaignImage;