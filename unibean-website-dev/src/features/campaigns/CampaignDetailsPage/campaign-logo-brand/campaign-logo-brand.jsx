import { Avatar, Tag, Typography } from "antd";
import imgDefaultBrand from "../../../../assets/images/brand.png";
import Spinner from "../../../../ui/Spinner";
import { formatDateCampaign, useImageValidity } from "../../../../utils/helpers";
import { useCampaignDetails } from "../useCampaignDetails";
import "./campaign-logo-brand.scss";

function CampaignLogoBrand() {
    const { Title } = Typography;
    const { isLoading, campaign } = useCampaignDetails();
    const logoDefaultImages = imgDefaultBrand;
    const logoImage = campaign && campaign.brandLogo;
    const isValidImages = useImageValidity(campaign, logoImage);

    if (isLoading) return <Spinner />;

    const getStatusTagColor = (stateCurrent) => {
        switch (stateCurrent) {
            case 1:
                return 'orange';
            case 2:
                return 'purple';
            case 3:
                return 'cyan';
            case 4:
                return 'default';
            case 5:
                return 'volcano';
            case 6:
                return 'red';
            case 7:
                return 'error';
            default:
                return 'default-color';
        }
    };

    return (
        <>
            <div className="campaign-details-brand">
                <Avatar.Group>
                    <Avatar
                        className="campaign-details-brand-logo"                 
                        shape="square"
                        src={isValidImages.find(image => true) ? logoImage : logoDefaultImages}
                    />
                </Avatar.Group>
                <Title className="campaign-details-title" level={3}>
                    {campaign.campaignName}
                </Title>
                <div className="campaign-tag">
                    <Tag className="campaign-details-status-tag" color={getStatusTagColor(campaign.currentStateId)}>
                        {campaign.currentStateName}
                    </Tag>
                </div>
            </div>
            <div className='campaign-details-brand-information'>
                <div>
                    <label>
                        Thương hiệu tổ chức {' '}
                    </label>
                    <span>
                        {campaign.brandName}
                    </span>
                </div>

                <span className="separator">|</span>

                <div>
                    <label>
                        Thể loại {' '}
                    </label>
                    <span>
                        {campaign.typeName}
                    </span>
                </div>
            </div>
            <div className='campaign-details-brand-information'>
                <div>
                    <label>
                        Diễn ra: {' '}
                    </label>
                    <span>
                        {formatDateCampaign(campaign.startOn)} - {formatDateCampaign(campaign.endOn)}
                    </span>
                </div>
            </div>
            {
                campaign.link !== null && campaign.link !== "null" ? (
                    <div className="link-web">
                        <label>
                            Website: {' '}
                        </label>

                        <span>
                            <a className="website-span" href={campaign.link} target="_blank">{campaign.link}</a>
                        </span>
                    </div>
                ) : (
                    null
                )
            }
        </>
    );
};

export default CampaignLogoBrand;