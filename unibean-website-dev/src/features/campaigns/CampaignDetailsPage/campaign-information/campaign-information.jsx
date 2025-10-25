import parse from "html-react-parser";
import styled from "styled-components";
import greenBean from "../../../../assets/images/dauxanh.png";
import { useCampaignDetails } from "../useCampaignDetails";
import "./campaign-information.scss";

const Total = styled.span`
  color: #2ecc71;
  font-weight: 600;
  font-size: 17px;
  margin-left: 5px;
`;

function CampaignInformation() {
    const { isLoading, campaign } = useCampaignDetails();
    if (isLoading) return;

    return (
        <>
            <div className='campaign-details-condition'>
                <label>
                    Thể lệ chương trình: {' '}
                </label>
                <span>
                    {parse(campaign.condition)}
                </span>
            </div>

            <div className='campaign-details-information'>
                <div>
                    <label>
                        Hạn mức:{" "}
                    </label>
                    <span>
                        <Total>
                            {campaign.totalCost.toLocaleString("vi-VN")}
                            <img className="shape-avatar-campaign-bean" src={greenBean} />
                        </Total>
                    </span>
                </div>

                <span className="separator">|</span>

                <div>
                    <label>
                        Đã chi: {' '}
                    </label>
                    <span>
                        <Total>
                            {campaign.usageCost.toLocaleString("vi-VN")}
                            <img className="shape-avatar-campaign-bean" src={greenBean} />
                        </Total>
                    </span>
                </div>
            </div>
             <div className='campaign-details-participant-information'>
                <label>
                    Lượng mã ưu đãi đã sử dụng: {' '}
                </label>
                <span>
                    {campaign.numberOfItemsUsed > 0
                        ? campaign.numberOfItemsUsed
                        : 0}
                </span>
            </div>
        </>
    );
};

export default CampaignInformation;