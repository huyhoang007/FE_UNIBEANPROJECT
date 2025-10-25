import { Avatar, Spin, Tag, Typography } from "antd";
import { HiPencil, HiTrash } from "react-icons/hi2";
import { Link, useNavigate } from "react-router-dom";
import redBean from "../../../../assets/images/daudo.png";
import imgDefaultProduct from "../../../../assets/images/product.png";
import Empty from "../../../../ui/Empty";
import Modal from "../../../../ui/Modal";
import { ButtonAction } from "../../../../ui/custom/Button/Button";
import ConfirmDeleteItem from "../../../../ui/custom/Modal/ModalConfirm";
import { TableItem } from "../../../../ui/custom/Table/TableItem";
import { formatDate, useImageValidity } from "../../../../utils/helpers";
import { useProduct } from "../useProduct";
import "./product-list.scss";

function ProductList() {
    const { Title } = Typography;
    const {
        isLoading,
        isDeleting,
        products,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort,
        removeProduct,
        isModalVisible,
        setIsModalVisible
    } = useProduct();
    const navigate = useNavigate();

    const productImages = products?.result?.map(product => product.productImage);
    const isValidImages = useImageValidity(products?.result, productImages);

    //Hàm xử lí việc sort store theo corresponding fields
    const handleSort = (pagination, filters, sorter) => {
        const sortOrder = sorter.order === "ascend" ? "asc" : "desc";

        switch (sorter.field) {
            case "ProductName":
                setSort(`${sorter.field},${sortOrder}`);
                break;
            case "Price":
                setSort(`${sorter.field},${sortOrder}`);
                break;
            case "Quantity":
                setSort(`${sorter.field},${sortOrder}`);
                break;
            case "DateCreated":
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
            title: "Sản phẩm",
            dataIndex: "ProductName",
            key: "ProductName",
            width: "18%",
            sorter: true
        },
        {
            title: "Số lượng",
            dataIndex: "Quantity",
            key: "Quantity",
            align: "center",
            sorter: true
        },
        {
            title: "Chi phí",
            dataIndex: "Price",
            key: "Price",
            align: "center",
            sorter: true
        },
        {
            title: "Ngày tạo",
            key: "DateCreated",
            dataIndex: "DateCreated",
            align: "center",
            sorter: true
        },
        {
            title: "Trạng thái",
            key: "State",
            dataIndex: "State",
            align: "center"
        },
        {
            title: "Hành động",
            key: "action",
            dataIndex: "action",
            align: "center"
        },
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

    if (!products?.result?.length) return <Empty resourceName="sản phẩm" />

    const data = products?.result?.map((product, index) => {
        const dataIndex = (page - 1) * limit + index + 1;
        const isValid = isValidImages[index];
        const avatarSrc = isValid ? product.productImage : imgDefaultProduct;

        return {
            key: product.id,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            ProductName: (
                <>
                    <Avatar.Group>
                        <Avatar
                            className="shape-avatar-product"
                            shape="square"
                            src={avatarSrc}
                        />
                        <div className="avatar-info">
                            <Title className="title-product-name" level={5}>{product.productName}</Title>
                            <p className="p-column-table">{product.categoryName} - {product.weight} kg</p>
                        </div>
                    </Avatar.Group>
                </>
            ),
            Quantity: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{product.quantity}</span>
                    </div>
                </>
            ),
            Price: (
                <>
                    <div className="store-description">
                        <span className="sale-price">
                            {product.price.toLocaleString('vi-VN')} <img className="shape-avatar-product-bean" src={redBean}></img>
                        </span>

                    </div>
                </>
            ),
            DateCreated: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{formatDate(product.dateCreated)}</span>
                    </div>
                </>
            ),
            State: (
                <>
                    <Tag className="status-tag" color={product.state ? "cyan" : "error"}>
                        {product.state ? "Hoạt động" : "Không hoạt động"}
                    </Tag>
                </>
            ),
            action: (
                <>
                    <div className="ant-employed-actions">
                        <Link to={`/products/edit/${product.id}`}>
                            <ButtonAction>
                                <HiPencil />
                            </ButtonAction>
                        </Link>
                        <div>
                            <Modal>
                                <Modal.Open opens="delete">
                                    <ButtonAction>
                                        <HiTrash />
                                    </ButtonAction>
                                </Modal.Open>
                                <Modal.Window name="delete">
                                    <ConfirmDeleteItem
                                        resourceName="sản phẩm"
                                        disabled={isDeleting}
                                        onConfirm={() => {
                                            removeProduct(product.id);
                                        }}
                                        visible={isModalVisible}
                                        setVisible={setIsModalVisible}
                                    />
                                </Modal.Window>
                            </Modal>
                        </div>
                    </div>
                </>
            )
        }
    });

    const handleRowClick = (record, columnKey) => {
        if (columnKey.target.tagName === "BUTTON" || columnKey.target.tagName === "svg" || columnKey.target.tagName === "path") {
            return; // Không thực hiện chuyển hướng
        }

        navigate(`/products/${record.key}`);
    };

    return (
        <>
            <Spin spinning={isLoading}>
                <TableItem
                    columns={columns}
                    dataSource={data}
                    handleSort={handleSort}
                    limit={limit}
                    label="Sản phẩm / Trang"
                    page={page}
                    elements={products?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                    handleRowClick={handleRowClick}
                />
            </Spin>
        </>
    );
};

export default ProductList;

