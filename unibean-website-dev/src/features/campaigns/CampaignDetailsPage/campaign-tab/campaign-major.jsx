import { Avatar, Spin, Tag, Typography } from "antd";
import imgDefaultMajor from "../../../../assets/images/majority.png";
import Empty from "../../../../ui/Empty";
import { TableItem } from "../../../../ui/custom/Table/TableItem";
import { useImageValidity } from "../../../../utils/helpers";
import { useCampaignMajor } from "../useCampaignMajor";
import "./scss/campaign-major.scss";

function CampaignMajor() {
    const { Title } = Typography;
    const {
        isLoading,
        campaignMajors,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort,
    } = useCampaignMajor();

    const majorImages = campaignMajors?.result?.map(major => major.image);
    const isValidImages = useImageValidity(campaignMajors?.result, majorImages);

    //Hàm xử lí việc sort store theo corresponding fields
    const handleSort = (pagination, filters, sorter) => {
        const sortOrder = sorter.order === "ascend" ? "asc" : "desc";

        switch (sorter.field) {
            case "MajorName":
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
            title: "Chuyên ngành",
            dataIndex: "MajorName",
            key: "MajorName",
            width: "18%",
            sorter: true
        },
        {
            title: "Mô tả",
            dataIndex: "Description",
            key: "Description"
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

    if (!campaignMajors?.result?.length) return <Empty resourceName="chuyên ngành" />

    const data = campaignMajors?.result?.map((major, index) => {
        const dataIndex = (page - 1) * limit + index + 1;
        const isValid = isValidImages[index];
        const avatarSrc = isValid ? major.image : imgDefaultMajor;

        return {
            key: index,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            MajorName: (
                <>
                    <Avatar.Group>
                        <Avatar
                            className="shape-avatar-product"
                            shape="square"
                            src={avatarSrc}
                        />
                        <div className="avatar-info">
                            <Title className="title-product-name" level={5}>{major.majorName}</Title>
                        </div>
                    </Avatar.Group>
                </>
            ),
            Description: (
                <>
                    {major.description ? (
                        <div className="campaign-description-major">
                            {major.description}
                        </div>
                    ) : (
                        <span>Chưa cập nhật</span>
                    )}
                </>
            ),
            State: (
                <>
                    <Tag className="status-tag" color={major.state ? "cyan" : "error"}>
                        {major.state ? "Hoạt động" : "Không hoạt động"}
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
                    label="Chuyên ngành / Trang"
                    page={page}
                    elements={campaignMajors?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                />
            </Spin>
        </>
    );
};

export default CampaignMajor;

