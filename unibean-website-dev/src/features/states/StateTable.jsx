import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import Empty from "../../ui/Empty";
import Pagination from "../../ui/Pagination";
import Spinner from "../../ui/Spinner";
import Table from "../../ui/Table";
import SetRowsPerPage from "./SetRowsPerPage";
import StateRow from "./StateRow";
import { useStates } from "./useStates";

const StyledHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export default function StateTable() {
  const [limit, setLimit] = useState();
  const { isLoading, states } = useStates(limit);
  const onLimitChange = (newLimit) => {
    setLimit(newLimit);
  };
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner />;
  if (!states?.result?.length)
    return <Empty resourceName="tình trạng đơn hàng" />;

  const filteredStates = filterStatesByState(
    states.result,
    searchParams.get("state")
  );

  return (
    <Table columns="0.5fr 2fr 2.1fr 1.1fr 1.1fr 1fr">
      <Table.Header>
        <StyledHeader>STT</StyledHeader>
        <div>Tình trạng đơn hàng</div>
        <div>Mô tả</div>
        <StyledHeader>Ngày tạo</StyledHeader>
        <StyledHeader>Tình trạng</StyledHeader>
        <StyledHeader>Hành động</StyledHeader>
      </Table.Header>

      <Table.Body
        data={filteredStates}
        render={(state, index) => (
          <StateRow
            state={state}
            key={state.id}
            index={index + 1}
            displayedIndex={
              (states.currentPage - 1) * states.pageSize + index + 1
            }
          />
        )}
      />
      <Table.Footer>
        <Pagination
          count={states?.rowCount}
          currentPage={states?.currentPage}
          pageSize={states?.pageSize}
          pageCount={states?.pageCount}
          totalCount={states?.totalCount}
        />
        <SetRowsPerPage
          pageSize={states?.pageSize}
          onLimitChange={onLimitChange}
          totalCount={states?.totalCount}
        />
      </Table.Footer>
    </Table>
  );
}

function filterStatesByState(states, filterValue) {
  if (!filterValue || filterValue === "all") {
    return states;
  }

  const filteredStations = states.filter((state) => {
    return state.state === (filterValue === "true");
  });

  return filteredStations;
}
