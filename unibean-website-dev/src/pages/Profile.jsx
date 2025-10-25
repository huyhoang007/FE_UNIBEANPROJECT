import AdminProfile from "../features/profile/admin/admin-profile";
import BrandProfile from "../features/profile/brand/BrandProfile";
import StaffProfile from "../features/profile/staff/staff-profile";
import storageService from "../services/storageService";

function Profile() {
  const role = storageService.getRoleLogin();

  return (
    <>
      {role === "Admin" && <AdminProfile />}
      {role === "Staff" && <StaffProfile />}
      {role === "Brand" && <BrandProfile />}
    </>
  );
}

export default Profile;
