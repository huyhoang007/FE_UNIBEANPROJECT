import { Button } from "antd";
import { Link } from "react-router-dom";
import "./AccessDenied.scss";

function AccessDenied() {
    return (
        <div className="wrapper-access-denied">
            <div className="box-access-denied">
                <h1 className="h1-access-denied">403</h1>
                <p className="p-access-denied">Xin lỗi, bạn không được phép truy cập trang này!</p>
                <Button className="btn-back">
                    <Link to="/dashboard">
                        Quay lại
                    </Link>
                </Button>
            </div>
        </div>

    );
}

export default AccessDenied;
