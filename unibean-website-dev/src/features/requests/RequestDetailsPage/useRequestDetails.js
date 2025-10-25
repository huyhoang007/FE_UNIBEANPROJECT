import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { getRequestById } from "../../../store/api/apiRequests";

export function useRequestDetails() {
    const { requestId } = useParams();
    const [requestDetails, setRequestDetails] = useState(null);
    const [requestTransaction, setRequestTransaction] = useState([]);

    const {
        isLoading,
        data: request,
        error
    } = useQuery({
        queryKey: ["request", requestId],
        queryFn: () => getRequestById(requestId),
        onSuccess: (data) => {
            setRequestDetails(data.data);
            setRequestTransaction(data.data.requestTransactions);
        },
        retry: false
    });

    return {
        isLoading, request, error, requestDetails, requestTransaction
    };
}