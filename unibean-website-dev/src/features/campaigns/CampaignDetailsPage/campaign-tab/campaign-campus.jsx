import { Avatar, Spin, Tag, Typography } from "antd";
import styled from "styled-components";
import imgDefaultCampus from "../../../../assets/images/campus.png";
import Empty from "../../../../ui/Empty";
import { TableItem } from "../../../../ui/custom/Table/TableItem";
import { formatPhoneNumber, formattedHours, useImageValidity } from "../../../../utils/helpers";
import { useCampaignCampus } from "../useCampaignCampus";
import "./scss/campaign-campus.scss";

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-size: 1.4rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500); 
  }
`;

const StackedTime = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-weight: 500;
`;

const StackedTimeFrameAbove = styled.span`
  color: #2ecc71;
`;

const StackedTimeFrameBelow = styled.span`
  color: red;
`;

function CampaignCampus() {
    const { Title } = Typography;
    const {
        isLoading,
        campaignCampuses,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort,
    } = useCampaignCampus();

    const campusImages = campaignCampuses?.result?.map(campus => campus.image);
    const isValidImages = useImageValidity(campaignCampuses?.result, campusImages);

    //Hàm xử lí việc sort store theo corresponding fields
    const handleSort = (pagination, filters, sorter) => {
        const sortOrder = sorter.order === "ascend" ? "asc" : "desc";

        switch (sorter.field) {
            case "CampusName":
                setSort(`${sorter.field},${sortOrder}`);
                break;
            default:
                // Xử lý các trường hợp khác
                break;
        }
    };

    // table code start
    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center"
        },
        {
            title: "Cơ sở",
            dataIndex: "CampusName",
            key: "CampusName",
            width: "18%",
            sorter: true
        },
        {
            title: "Thời gian làm việc",
            dataIndex: "Hours",
            key: "Hours"
        },
        {
            title: "Liên hệ",
            dataIndex: "Contact",
            key: "Contact"
        },
        {
            title: "Địa chỉ",
            key: "Address",
            dataIndex: "Address"
        },
        {
            title: "Trạng thái",
            key: "State",
            dataIndex: "State",
            align: "center"
        }
    ];

    if (isLoading) {
        return (
            <Spin>
                <TableItem
                    columns={columns}
                    dataSource={[]}
                    pagination={false}
                />
            </Spin>
        );
    }

    if (!campaignCampuses?.result?.length) return <Empty resourceName="cơ sở" />

    const data = campaignCampuses?.result?.map((campus, index) => {
        const dataIndex = (page - 1) * limit + index + 1;
        const isValid = isValidImages[index];
        const avatarSrc = isValid ? campus.image : imgDefaultCampus;

        return {
            key: index,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            CampusName: (
                <>
                    <Avatar.Group>
                        <Avatar
                            className="shape-avatar-product"
                            shape="square"
                            src={avatarSrc}
                        />
                        <div className="avatar-info">
                            <Title className="title-product-name" level={5}>{campus.campusName}</Title>
                            <p className="p-column-table">{campus.universityName} tại {campus.areaName}</p>
                        </div>
                    </Avatar.Group>
                </>
            ),
            Hours: (
                <>
                    <StackedTime>
                        <span>
                            Mở cửa:{" "}
                            <StackedTimeFrameAbove>
                                {formattedHours(campus.openingHours)}
                            </StackedTimeFrameAbove>
                        </span>
                        <span>
                            Đóng cửa:{" "}
                            <StackedTimeFrameBelow>
                                {formattedHours(campus.closingHours)}
                            </StackedTimeFrameBelow>
                        </span>
                    </StackedTime>
                </>
            ),
            Contact: (
                <>
                    <Stacked>
                        {
                            campus.email === null && campus.phone === null ? (
                                <>
                                    <span className="style-p-contact">Chưa cập nhật</span>
                                </>
                            ) : (
                                <>
                                    <span>{campus.email !== null
                                        ? campus.email
                                        : "Chưa cập nhật Email"}
                                    </span>
                                    <span>{campus.phone !== null
                                        ? formatPhoneNumber(campus.phone)
                                        : "Chưa cập nhật số điện thoại"}
                                    </span>
                                </>
                            )
                        }
                    </Stacked>
                </>
            ),
            Address: (
                <>
                    <div className="campaign-item-address">
                        {campus.address}
                    </div>
                </>
            ),
            State: (
                <>
                    <Tag className="status-tag" color={campus.state ? "cyan" : "error"}>
                        {campus.state ? "Hoạt động" : "Không hoạt động"}
                    </Tag>
                </>
            )
        }
    });

    return (
        <>
            <Spin spinning={isLoading}>
                <TableItem
                    columns={columns}
                    dataSource={data}
                    handleSort={handleSort}
                    limit={limit}
                    label="Cơ sở / Trang"
                    page={page}
                    elements={campaignCampuses?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                />
            </Spin>
        </>
    );
};

export default CampaignCampus;

