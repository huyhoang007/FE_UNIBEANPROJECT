import storageService from "../services/storageService";
import DashboardAdmin from "./Dashboard/DashboardAdmin";
import DashboardStaff from "./Dashboard/DashboardStaff";
import DashboardBrand from "./Dashboard/DashboardBrand";

function Dashboard() {
  const roleLogin = storageService.getRoleLogin();
  return (
    <>
      {roleLogin === "Admin" && <DashboardAdmin />}
      {roleLogin === "Staff" && <DashboardStaff />}
      {roleLogin === "Brand" && <DashboardBrand />}
    </>
  );
}

export default Dashboard;
