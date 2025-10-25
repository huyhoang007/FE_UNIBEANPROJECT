import Title from "antd/lib/typography/Title";
import CampusFormCreate from "../../features/universities/UniversityDetailsPage/university-campus/campus-form/campus-form-create";

export default function CampusCreatePage() {
    return (
        <>
            <div className="title-table-list">
                <Title className="title-name-table-list" level={2}>
                    Thêm cơ sở mới
                </Title>
            </div>
            <div>
                <CampusFormCreate />
            </div>
        </>
    );
}
