import { Affix, Layout } from "antd";
import jwtDecode from "jwt-decode";
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import storageService from "../../services/storageService";
import Header from "./Header";
import Sidenav from "./Sidenav";

const { Header: AntHeader, Content, Sider } = Layout;

function Main() {
  const navigate = useNavigate();
  useEffect(() => {
    let token = storageService.getAccessToken();
    let nameLogin = storageService.getNameLogin();
    if (token) {
      const tokenDecode = jwtDecode(token);
      const currentTime = Math.floor(Date.now() / 1000);
      if (currentTime > tokenDecode.exp) {
        storageService.removeAccessToken();
        storageService.removeRoleLogin();
        storageService.removeNameLogin();
        storageService.removeLoginId();
        storageService.removeAvatarLogin();
        navigate('/sign-in');
      }

      else if (nameLogin === "" || nameLogin === null) {
        storageService.removeAccessToken();
        storageService.removeRoleLogin();
        storageService.removeNameLogin();
        storageService.removeLoginId();
        storageService.removeAvatarLogin();
        navigate('/sign-in');
      }
    }
    else {
      storageService.removeAccessToken();
      storageService.removeRoleLogin();
      storageService.removeNameLogin();
      storageService.removeLoginId();
      storageService.removeAvatarLogin();
      navigate('/sign-in');
    }
  }, []);

  const [visible, setVisible] = useState(false);
  const [placement, setPlacement] = useState("right");
  const [sidenavColor, setSidenavColor] = useState("#2ECC71");
  const [sidenavType, setSidenavType] = useState("transparent");
  const [fixed, setFixed] = useState(false);

  const openDrawer = () => setVisible(!visible);
  const handleSidenavType = (type) => setSidenavType(type);
  const handleSidenavColor = (color) => setSidenavColor(color);
  const handleFixedNavbar = (type) => setFixed(type);

  let { pathname } = useLocation();
  pathname = pathname.replace("/", "");

  useEffect(() => {
    if (pathname === "rtl") {
      setPlacement("left");
    } else {
      setPlacement("right");
    }
  }, [pathname]);

  return (
    <Layout
      className={`layout-dashboard ${pathname === "profile" ? "layout-profile" : ""
        } ${pathname === "rtl" ? "layout-dashboard-rtl" : ""}`}
    >
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        onCollapse={(collapsed, type) => {
          console.log(collapsed, type);
        }}
        trigger={null}
        width={270}
        theme="light"
        className={`sider-primary ant-layout-sider-primary ${sidenavType === "#fff" ? "active-route" : ""
          }`}
        style={{ background: "#fff" }}
      >
        <Sidenav color={sidenavColor} />
      </Sider>
      <Layout>
        {fixed ? (
          <Affix>
            <AntHeader className={`${fixed ? "ant-header-fixed" : ""}`}>
              <Header
                onPress={openDrawer}
                name={pathname}
                subName={pathname}
                handleSidenavColor={handleSidenavColor}
                handleSidenavType={handleSidenavType}
                handleFixedNavbar={handleFixedNavbar}
              />
            </AntHeader>
          </Affix>
        ) : (
          <AntHeader className={`${fixed ? "ant-header-fixed" : ""}`}>
            <Header
              onPress={openDrawer}
              name={pathname}
              subName={pathname}
              handleSidenavColor={handleSidenavColor}
              handleSidenavType={handleSidenavType}
              handleFixedNavbar={handleFixedNavbar}
            />
          </AntHeader>
        )}
        <Content className="content-ant"><Outlet /></Content>
      </Layout>
    </Layout>
  );
}

export default Main;
