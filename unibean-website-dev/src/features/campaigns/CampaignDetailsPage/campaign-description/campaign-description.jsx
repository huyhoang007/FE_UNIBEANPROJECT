import parse from "html-react-parser";
import { useCampaignDetails } from "../useCampaignDetails";
import "./campaign-description.scss";

function CampaignDescription() {
    const { isLoading, campaign } = useCampaignDetails();

    if (isLoading) return;

    return (
        <>
            <div className="campaign-details-description">
                {parse(campaign.description)}
            </div>
        </>
    );
};

export default CampaignDescription;