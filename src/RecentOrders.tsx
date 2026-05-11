import React, { useEffect, useState } from "react";
import {
  Card,
  Table,
  Text,
  Badge,
  Select,
  Loader,
  Center,
  Group,
} from "@mantine/core";
import { recentordersApi } from "./api/orderapi";

interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  status: string;
  createdAt: string;
}

const RecentOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchRecentOrders();
  }, []);

  const fetchRecentOrders = async () => {
    try {
      const response = await recentordersApi();
      setOrders(response.data);
    } catch (error) {
      console.error("Failed to fetch recent orders", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (
    orderId: number,
    newStatus: string | null
  ) => {
    if (!newStatus) return;

    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "green";

      case "PENDING":
        return "yellow";

      case "CANCELLED":
        return "red";

      case "SHIPPED":
        return "blue";

      default:
        return "gray";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <Center mt="xl">
        <Loader />
      </Center>
    );
  }

  return (
    <Card
      shadow="sm"
      radius="md"
      withBorder
      padding="lg"
      mt="xl"
    >
      <Group justify="space-between" mb="md">
        <Text fw={700} size="lg">
          Recent Orders
        </Text>
      </Group>

      <Table
        striped
        highlightOnHover
        verticalSpacing="md"
      >
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Order ID</Table.Th>
            <Table.Th>User ID</Table.Th>
            <Table.Th>Amount</Table.Th>
            <Table.Th>Status</Table.Th>
            <Table.Th>Date</Table.Th>
            <Table.Th>Update Status</Table.Th>
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {orders.map((order) => (
            <Table.Tr key={order.id}>
              <Table.Td>
                #{order.id}
              </Table.Td>

              <Table.Td>
                User {order.userId}
              </Table.Td>

              <Table.Td fw={600}>
                {formatCurrency(order.totalAmount)}
              </Table.Td>

              <Table.Td>
                <Badge
                  color={getStatusColor(order.status)}
                  variant="light"
                >
                  {order.status}
                </Badge>
              </Table.Td>

              <Table.Td>
                {formatDate(order.createdAt)}
              </Table.Td>

              <Table.Td>
                <Select
                  size="xs"
                  value={order.status}
                  onChange={(value) =>
                    handleStatusChange(order.id, value)
                  }
                  data={[
                    "PENDING",
                    "CONFIRMED",
                    "SHIPPED",
                    "CANCELLED",
                  ]}
                />
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Card>
  );
};

export default RecentOrders;