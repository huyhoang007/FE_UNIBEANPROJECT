import Empty from "../../ui/Empty";
import Menus from "../../ui/Menus";
import Table from "../../ui/Table";
import StationRow from "./StationRow";

import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import Pagination from "../../ui/Pagination";
import Spinner from "../../ui/Spinner";
import StackedHeader from "../../ui/StackedHeader";
import SetRowsPerPage from "./SetRowsPerPage";
import { useStations } from "./useStations";

const StyledHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
const StyledButton = styled.div`
  background: none;
  border: none;
  cursor: pointer;

  &:hover {
    background-color: var(--color-grey-50);
  }
`;

function StationTable() {
  const [limit, setLimit] = useState();
  const [sortField, setSortField] = useState("Id");
  const [sortOrder, setSortOrder] = useState("desc");
  const { stations, isLoading } = useStations(limit, sortField, sortOrder);
  const [currentPage, setCurrentPage] = useState(1);
  const onLimitChange = (newLimit) => {
    setLimit(newLimit);
    setCurrentPage(1);
  };
  const [searchParams] = useSearchParams();
  if (isLoading) return <Spinner />;
  if (!stations?.result?.length) return <Empty resourceName="trạm nhận hàng" />;

  const filteredStations = filterStationsByState(
    stations.result,
    searchParams.get("state")
  );

  const handleStackedClick = (clickedColumn) => {
    setSortField(clickedColumn);
    setSortOrder((prevSortOrder) => (prevSortOrder === "asc" ? "desc" : "asc"));
  };

  return (
    <Menus>
      <Table columns="0.5fr 2.2fr 1.7fr 1.6fr 1.2fr 1.1fr 1.2fr">
        <Table.Header>
          <StyledHeader>STT</StyledHeader>
          <StackedHeader
            label="Tên trạm"
            onClick={() => handleStackedClick("StationName")}
            $ascending={sortField === "StationName" && sortOrder === "asc"}
            $active={sortField === "StationName"}
          />
          <div>Liên hệ</div>
          <div>Thời gian làm việc</div>
          <StackedHeader
            label="Ngày tạo"
            onClick={() => handleStackedClick("DateCreated")}
            $ascending={sortField === "DateCreated" && sortOrder === "asc"}
            $active={sortField === "DateCreated"}
          />
          <StyledHeader>Trạng thái</StyledHeader>
          <StyledHeader>Hành động</StyledHeader>
        </Table.Header>

        <Table.Body
          data={filteredStations}
          render={(station, index) => (
            <StyledButton>
              <StationRow
                key={station.id}
                station={station}
                index={index + 1}
                displayedIndex={
                  (stations.currentPage - 1) * stations.pageSize + index + 1
                }
              />
            </StyledButton>
          )}
        />
        <Table.Footer>
          <Pagination
            count={stations?.rowCount}
            currentPage={currentPage}
            pageSize={stations?.pageSize}
            pageCount={stations?.pageCount}
            totalCount={stations?.totalCount}
          />
          <SetRowsPerPage
            pageSize={stations?.pageSize}
            onLimitChange={onLimitChange}
          />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default StationTable;

function filterStationsByState(stations, filterValue) {
  if (!filterValue || filterValue === "all") {
    return stations;
  }

  const filteredStations = stations.filter((station) => {
    return station.state === (filterValue === "true");
  });

  return filteredStations;
}
