import Title from "antd/lib/typography/Title";
import StaffFormCreate from "../../features/staffs/StaffCreatePage/staff-form-create";

function StaffCreatePage() {
    return (
        <>
            <div className="title-table-list">
                <Title className="title-name-table-list" level={2}>
                    Thêm nhân viên mới
                </Title>
            </div>
            <div>
                <StaffFormCreate />
            </div>
        </>
    );
};

export default StaffCreatePage;