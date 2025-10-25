import { Card, Col, Row } from "antd";
import Title from "antd/lib/typography/Title";
import ProductFilter from "../../features/products/ProductPage/product-filter/product-filter";
import ProductSearch from "../../features/products/ProductPage/product-search/product-search";
import { ProductProvider } from "../../features/products/ProductPage/useProduct";
import "./scss/ProductPage.scss";

function ProductPage() {
    return (
        <ProductProvider>
            <div className="title-table-list">
                <Title className="title-name-table-list" level={2}>
                    Danh sách sản phẩm
                </Title>
                <ProductSearch />
            </div>

            <div className="tabled">
                <Row gutter={[24, 0]}>
                    <Col xs="24" xl={24}>
                        <Card
                            bordered={false}
                            className="criclebox tablespace mb-24"
                        >
                            <ProductFilter />                          
                        </Card>
                    </Col>
                </Row>
            </div>
        </ProductProvider>
    );
};

export default ProductPage;