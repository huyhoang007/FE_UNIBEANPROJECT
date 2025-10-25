import {
  HiOutlineBuildingStorefront,
  HiOutlineCog,
  HiOutlineCreditCard,
  HiOutlineShoppingBag,
} from "react-icons/hi2";
import Stat from "./Stat";
import StatBalanceBean from "./StatBalanceBean";

export default function Stats({ titles }) {
  return (
    <>
      <Stat
        title="Đơn hàng"
        color="blue"
        icon={<HiOutlineShoppingBag />}
        value={titles?.numberOfOrders}
      />
      <StatBalanceBean
        title="Chi phí đơn hàng"
        color="green"
        icon={<HiOutlineCreditCard />}
        value={titles?.costOfOrders}
      />
      <Stat
        title="Trạm nhận hàng"
        color="indigo"
        icon={<HiOutlineBuildingStorefront />}
        value={titles?.stationName}
      />
      <Stat
        title="Trạng thái trạm"
        color="yellow"
        icon={<HiOutlineCog />}
        value={titles?.stationStateName}
      />
    </>
  );
}
