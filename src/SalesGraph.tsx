import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@mantine/core";
import { getsalesgraphApi } from "./api/orderapi";

interface RevenueData {
  date: string;
  revenue: number;
}

const SalesGraph = () => {
  const [data, setData] = useState<RevenueData[]>([]);

  useEffect(() => {
    fetchRevenueData();
  }, []);

  const fetchRevenueData = async () => {
    try {
      const response = await getsalesgraphApi();

      const formattedData = Object.entries(response.data).map(
        ([date, revenue]) => ({
          date,
          revenue: Number(revenue),
        })
      );

      setData(formattedData);
    } catch (error) {
      console.error("Failed to fetch revenue data", error);
    }
  };

  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      style={{ width: "100%", height: "320px" }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold mb-0">Revenue Overview</h5>
      </div>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
            strokeWidth={5}
            dot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default SalesGraph;