import { Card, Col, Row } from "antd";
import Title from "antd/lib/typography/Title";
import { useNavigate, useParams } from "react-router-dom";
import ProductBrand from "../../features/products/ProductDetailsPage/product-brand/product-brand";
import ProductImage from "../../features/products/ProductDetailsPage/product-image/product-image";
import ProductInformation from "../../features/products/ProductDetailsPage/product-information/product-information";
import ProductPrice from "../../features/products/ProductDetailsPage/product-price/product-price";
import ButtonText from "../../ui/ButtonText";
import { NavigateEditButton } from "../../ui/custom/Button/Button";
import "./scss/ProductDetailsPage.scss";

function ProductDetailsPage() {
  const { productId } = useParams();
  const navigate = useNavigate();

  return (
    <>
      <div className="title-table-list">
        <Title className="title-name-table-list" level={2}>
          Chi tiết sản phẩm
        </Title>
      </div>
      <div className="btn-header">
        <div>
          <ButtonText onClick={() => navigate('/products')}>&larr; Quay lại</ButtonText>
        </div>
        <div>
          <NavigateEditButton navigateURL={`/products/edit/${productId}`} />
        </div>
      </div>

      <Row>
        <Col xl={24}>
          <Card className="product-details-card">
            <div className="d-flex">
              <Col xl={8} className="d-flex align-items-center justify-content-center">
                <ProductImage />
              </Col>
              <Col xl={16}>
                <div>
                  <ProductBrand />
                  <ProductPrice />
                </div>
                <div>
                  <hr className="line-break-product-details" />
                </div>
                <div>
                  <ProductInformation />
                </div>
              </Col>
            </div>
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default ProductDetailsPage;
