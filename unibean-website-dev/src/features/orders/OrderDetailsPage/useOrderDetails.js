import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { getOrderById, updateOrderState } from "../../../store/api/apiOrders";

export function useOrderDetails() {
    const { orderId } = useParams();
    const queryClient = useQueryClient();
    const [stateUpdate, setStateUpdate] = useState({
        state: 0,
        note: ''
    });
    const [selectedStates, setSelectedStates] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const {
        isLoading,
        data: order,
        error
    } = useQuery({
        queryKey: ["order", orderId],
        queryFn: () => getOrderById(orderId),
        retry: false
    });

    const { mutate: editStateOrder, isLoading: isEditing } = useMutation({
        mutationFn: ({ orderId, data }) => {
            return updateOrderState(orderId, data);
        },
        onSuccess: () => {
            setIsModalVisible(false);
            queryClient.invalidateQueries(['order', orderId]);
        },
        onError: (error) => {
            console.error('Failed to update state:', error);
        }
    });

    return {
        isLoading, isEditing, order, error,
        stateUpdate, setStateUpdate,
        selectedStates, setSelectedStates,
        editStateOrder,
        isModalVisible, setIsModalVisible
    };
}