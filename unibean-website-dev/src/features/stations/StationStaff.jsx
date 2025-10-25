import Spinner from "../../ui/Spinner";
import StationDetailStaff from "./StationDetailStaff";
import { useStaff } from "./useStaff";

export default function StationStaff() {
  const { staffStation, isLoading } = useStaff();
  if (isLoading) return <Spinner />;
  return (
    <>
      {staffStation ? (
        <StationDetailStaff stationId={staffStation?.stationId} />
      ) : (
        "Chưa cập nhật email"
      )}
    </>
  );
}
