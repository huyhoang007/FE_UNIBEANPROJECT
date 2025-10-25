import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import "antd/dist/antd.css";
import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./assets/styles/App.scss";
import "./assets/styles/responsive.scss";
import Main from "./components/layout/Main";
import CampaignsByBrandId from "./features/brands/CampaignsByBrandId";
import ScrollToTop from "./hooks/useScrollToTop";
import AccessDenied from "./pages/AccessDenied/AccessDenied";
import ActivityDetailsPage from "./pages/ActivityManagement/ActivityDetailsPage";
import ActivityPage from "./pages/ActivityManagement/ActivityPage";
import Brand from "./pages/BrandManagement/Brand";
import BrandCreatePage from "./pages/BrandManagement/BrandCreatePage";
import BrandTransactionPage from "./pages/BrandManagement/BrandTransaction";
import Brands from "./pages/BrandManagement/Brands";
import CampaignCreatePage from "./pages/CampaignManagement/CampaignCreatePage";
import CampaignDetailsPage from "./pages/CampaignManagement/CampaignDetailsPage";
import CampaignPage from "./pages/CampaignManagement/CampaignPage";
import CampaignUpdatePage from "./pages/CampaignManagement/CampaignUpdatePage";
import CampusCreatePage from "./pages/CampusManagement/CampusCreatePage";
import CampusDetailsPage from "./pages/CampusManagement/CampusDetailsPage";
import CampusUpdatePage from "./pages/CampusManagement/CampusUpdatePage";
import CampaignTypeDetail from "./pages/CategoryManagement/Campaign/CampaignTypeDetail";
import Categories from "./pages/CategoryManagement/Categories";
import Category from "./pages/CategoryManagement/Product/Category";
import VoucherTypeDetails from "./pages/CategoryManagement/Voucher/VoucherTypeDetails";
import MajorDetailsPage from "./pages/MajorManagement/MajorDetailsPage";
import MajorPage from "./pages/MajorManagement/MajorPage";
import OrderDetailsPage from "./pages/OrderManagement/OrderDetailsPage";
import OrderPage from "./pages/OrderManagement/OrderPage";
import ProductCreatePage from "./pages/ProductManagement/ProductCreatePage";
import ProductDetailsPage from "./pages/ProductManagement/ProductDetailsPage";
import ProductPage from "./pages/ProductManagement/ProductPage";
import ProductUpdatePage from "./pages/ProductManagement/ProductUpdatePage";
import Profile from "./pages/Profile";
import RequestPage from "./pages/RequestManagement/Request";
import RequestDetailsPage from "./pages/RequestManagement/RequestDetails";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import StaffCreatePage from "./pages/StaffManagement/StaffCreatePage";
import StaffDetailsPage from "./pages/StaffManagement/StaffDetailsPage";
import StaffPage from "./pages/StaffManagement/StaffPage";
import Station from "./pages/StationManagement/Station";
import Stations from "./pages/StationManagement/Stations";
import StoreCreatePage from "./pages/StoreManagement/StoreCreatePage";
import StoreDetailsPage from "./pages/StoreManagement/StoreDetailsPage";
import StorePage from "./pages/StoreManagement/StorePage";
import StoreUpdatePage from "./pages/StoreManagement/StoreUpdatePage";
import Student from "./pages/StudentManagement/Student";
import StudentCreatePage from "./pages/StudentManagement/StudentCreatePage";
import Students from "./pages/StudentManagement/Students";
import UniversityDetailsPage from "./pages/UniversityManagement/UniversityDetailsPage";
import UniversityPage from "./pages/UniversityManagement/UniversityPage";
import VerificationCodePage from "./pages/VerificationCode/VerificationCodePage";
import storageService from "./services/storageService";
import GlobalStyles from "./styles/GlobalStyles";
import Areas from "./pages/AreaManagement/Areas";
import Area from "./pages/AreaManagement/Area";
import Vouchers from "./pages/VoucherManagement/Vouchers";
import Voucher from "./pages/VoucherManagement/Voucher";
import VoucherCreatePage from "./pages/VoucherManagement/VoucherCreatePage";
import Home from "./pages/Home";
import VoucherItems from "./pages/VoucherItemManagement/VoucherItems";
import VoucherItem from "./pages/VoucherItemManagement/VoucherItem";
import Dashboard from "./pages/Dashboard";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});

function App() {
  const [roleLogin, setRoleLogin] = useState(storageService.getRoleLogin());

  const handleLogin = (newRoleLogin) => {
    storageService.setRoleLogin(newRoleLogin);
    setRoleLogin(newRoleLogin);
  };

  const checkAccess = (allowedRoles, route) => {
    if (allowedRoles.includes(roleLogin)) {
      return route;
    } else {
      return <Navigate to="/forbidden" replace />;
    }
  };

  return (
    <div className="App">
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <GlobalStyles />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/sign-up" exact element={<SignUp />} />
            <Route
              path="/sign-in"
              exact
              element={<SignIn onLogin={handleLogin} />}
            />
            <Route path="*" exact element={<Main />}>
              <Route path="dashboard" index element={<Dashboard />} />
              <Route path="profile" element={<Profile />} />
              <Route
                path="stations"
                element={checkAccess(["Admin", "Staff"], <Stations />)}
              />
              <Route
                path="stations/:stationId"
                element={checkAccess(["Admin", "Staff"], <Station />)}
              />
              <Route
                path="brands"
                element={checkAccess(["Admin", "Brand"], <Brands />)}
              />
              <Route
                path="brands/:brandId/campaigns"
                element={checkAccess(["Admin"], <CampaignsByBrandId />)}
              />
              <Route
                path="brands/:brandId/stores/:storeId"
                element={checkAccess(["Admin"], <StoreDetailsPage />)}
              />
              <Route
                path="brands/:brandId"
                element={checkAccess(["Admin", "Brand"], <Brand />)}
              />
              <Route
                path="brands/create"
                element={checkAccess(["Admin"], <BrandCreatePage />)}
              />
              <Route
                path="students"
                element={checkAccess(["Admin"], <Students />)}
              />
              <Route
                path="students/:studentId"
                element={checkAccess(["Admin"], <Student />)}
              />
              <Route
                path="students/create"
                element={checkAccess(["Admin"], <StudentCreatePage />)}
              />

              <Route path="areas" element={checkAccess(["Admin"], <Areas />)} />
              <Route
                path="areas/:areaId"
                element={checkAccess(["Admin"], <Area />)}
              />

              <Route
                path="vouchers"
                element={checkAccess(["Brand"], <Vouchers />)}
              />
              <Route
                path="vouchers/:voucherId"
                element={checkAccess(["Brand"], <Voucher />)}
              />

              <Route
                path="vouchers/create"
                element={checkAccess(["Brand"], <VoucherCreatePage />)}
              />

              <Route
                path="vouchers/edit/:voucherId"
                element={checkAccess(["Brand"], <VoucherCreatePage />)}
              />

              <Route
                path="voucher-items"
                element={checkAccess(["Brand"], <VoucherItems />)}
              />
              <Route
                path="voucher-items/:voucherItemId"
                element={checkAccess(["Brand"], <VoucherItem />)}
              />

              <Route
                path="categories"
                element={checkAccess(["Admin"], <Categories />)}
              />
              <Route
                path="categories/:categoryId"
                element={checkAccess(["Admin"], <Category />)}
              />

              <Route
                path="categories/voucher-type/:voucherTypeId"
                element={checkAccess(["Admin"], <VoucherTypeDetails />)}
              />

              <Route
                path="categories/campaign-type/:campaignTypeId"
                element={checkAccess(["Admin"], <CampaignTypeDetail />)}
              />
              <Route
                path="products"
                element={checkAccess(["Admin"], <ProductPage />)}
              />

              <Route
                path="products/:productId"
                element={checkAccess(["Admin"], <ProductDetailsPage />)}
              />

              <Route
                path="products/create"
                element={checkAccess(["Admin"], <ProductCreatePage />)}
              />

              <Route
                path="products/edit/:productId"
                element={checkAccess(["Admin"], <ProductUpdatePage />)}
              />

              <Route
                path="orders"
                element={checkAccess(["Admin", "Staff"], <OrderPage />)}
              />

              <Route
                path="orders/:orderId"
                element={checkAccess(["Admin", "Staff"], <OrderDetailsPage />)}
              />

              <Route
                path="requests"
                element={checkAccess(["Admin"], <RequestPage />)}
              />

              <Route
                path="requests/:requestId"
                element={checkAccess(["Admin"], <RequestDetailsPage />)}
              />

              <Route
                path="campaigns"
                element={checkAccess(["Brand", "Admin"], <CampaignPage />)}
              />

              <Route
                path="campaigns/:campaignId"
                element={checkAccess(
                  ["Brand", "Admin"],
                  <CampaignDetailsPage />
                )}
              />

              <Route
                path="campaigns/:campaignId/voucher-items/:voucherItemId"
                element={checkAccess(["Admin"], <VoucherItem />)}
              />

              <Route
                path="campaigns/create"
                element={checkAccess(["Brand"], <CampaignCreatePage />)}
              />

              <Route
                path="campaigns/edit/:campaignId"
                element={checkAccess(["Brand"], <CampaignUpdatePage />)}
              />

              <Route
                path="staffs"
                element={checkAccess(["Admin"], <StaffPage />)}
              />

              <Route
                path="staffs/:staffId"
                element={checkAccess(["Admin"], <StaffDetailsPage />)}
              />

              <Route
                path="staffs/create"
                element={checkAccess(["Admin"], <StaffCreatePage />)}
              />

              <Route
                path="universities"
                element={checkAccess(["Admin"], <UniversityPage />)}
              />

              <Route
                path="universities/:universityId"
                element={checkAccess(["Admin"], <UniversityDetailsPage />)}
              />

              <Route
                path="universities/:universityId/campuses/:campusId"
                element={checkAccess(["Admin"], <CampusDetailsPage />)}
              />

              <Route
                path="universities/:universityId/campuses/create"
                element={checkAccess(["Admin"], <CampusCreatePage />)}
              />

              <Route
                path="universities/:universityId/campuses/edit/:campusId"
                element={checkAccess(["Admin"], <CampusUpdatePage />)}
              />

              <Route
                path="majors"
                element={checkAccess(["Admin"], <MajorPage />)}
              />

              <Route
                path="majors/:majorId"
                element={checkAccess(["Admin"], <MajorDetailsPage />)}
              />

              <Route
                path="activities"
                element={checkAccess(["Admin"], <ActivityPage />)}
              />

              <Route
                path="activities/:activityId"
                element={checkAccess(["Admin"], <ActivityDetailsPage />)}
              />

              <Route
                path="stores"
                element={checkAccess(["Brand"], <StorePage />)}
              />

              <Route
                path="stores/:storeId"
                element={checkAccess(["Brand"], <StoreDetailsPage />)}
              />

              <Route
                path="stores/create"
                element={checkAccess(["Brand"], <StoreCreatePage />)}
              />

              <Route
                path="stores/edit/:storeId"
                element={checkAccess(["Brand"], <StoreUpdatePage />)}
              />

              <Route
                path="transactions"
                element={checkAccess(["Brand"], <BrandTransactionPage />)}
              />

              <Route path="forbidden" exact element={<AccessDenied />} />
              <Route path="/*" element={<Navigate to="/dashboard" replace />} />
            </Route>
            <Route
              path="verification"
              exact
              element={<VerificationCodePage />}
            />
          </Routes>
        </BrowserRouter>
        <Toaster
          position="top-right"
          gutter={12}
          containerStyle={{ margin: "8px" }}
          toastOptions={{
            success: {
              duration: 3000,
            },
            error: {
              duration: 5000,
            },
            style: {
              fontSize: "16px",
              maxWidth: "500px",
              padding: "16px 24px",
              backgroundColor: "var(--color-grey-0",
              color: "var(--color-grey-700",
            },
          }}
        />
      </QueryClientProvider>
    </div>
  );
}

export default App;
