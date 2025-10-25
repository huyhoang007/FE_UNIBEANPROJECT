import { Card, Row } from "antd";
import { useNavigate } from "react-router-dom";
import greenBean from "../../../assets/images/dauxanh.png";
import ButtonText from "../../../ui/ButtonText";
import Spinner from "../../../ui/Spinner";
import { formatDateTime } from "../../../utils/helpers";
import "./request-details.scss";
import { useRequestDetails } from "./useRequestDetails";

export const RequestDetails = () => {
    const { isLoading, requestDetails, requestTransaction } = useRequestDetails();
    const navigate = useNavigate();

    if (isLoading) return <Spinner />;

    return (
        <>
            <div className="btn-header">
                <div>
                    <ButtonText onClick={() => navigate('/requests')}>&larr; Quay lại</ButtonText>
                </div>
            </div>
            <div>
                <Card>
                    <Row>
                        <div className="title-request">
                            <h4>Thông tin giao dịch</h4>
                        </div>
                    </Row>
                    <Row className="row-request-details">
                        <div className="request-information">
                            <label>Tên quản trị viên: </label>
                            <span>{requestDetails?.adminName}</span>
                        </div>
                    </Row>
                    <Row className="row-request-details">
                        <div className="request-information">
                            <label>Mã giao dịch: </label>
                            <span>{requestDetails?.id}</span>
                        </div>
                    </Row>
                    <Row className="row-request-details">
                        <div className="request-information">
                            <label>Thời gian giao dịch: </label>
                            <span>
                                {requestDetails?.dateCreated && formatDateTime(requestDetails.dateCreated)}
                            </span>
                        </div>
                    </Row>
                    <Row className="row-request-details">
                        <div className="request-information">
                            <label>Nội dung giao dịch: </label>
                            <span>
                                {requestDetails?.description}
                            </span>
                        </div>
                    </Row>
                    <Row className="row-request-details">
                        <div className="request-information">
                            <label>Số đậu: </label>
                            <span className="request-infor-amount">
                                {requestDetails?.amount.toLocaleString('vi-VN')}
                                <img className="shape-avatar-request-details-bean" src={greenBean} />
                            </span>
                        </div>
                    </Row>
                    <Row className="row-request-details">
                        <div className="request-information">
                            <label>Loại ví: </label>
                            <span>
                                {requestTransaction.map((transaction, index) => {
                                    return (
                                        <div key={index}>
                                            {transaction.walletTypeName}
                                        </div>);
                                })}
                            </span>
                        </div>
                    </Row>
                    <Row className="row-request-details">
                        <div className="request-information">
                            <label>Doanh nghiệp được hưởng: </label>
                            <span>
                                {requestDetails?.brandName}
                            </span>
                        </div>
                    </Row>
                    <Row className="row-request-details">
                        <div className="request-information">
                            <label>Tỉ lệ chuyển đổi: </label>
                            <span>
                                {requestTransaction.map((transaction, index) => {
                                    return (
                                        <div key={index}>
                                            {transaction.rate}
                                        </div>);
                                })}
                            </span>
                        </div>
                    </Row>
                </Card>
            </div>
        </>
    );
}
