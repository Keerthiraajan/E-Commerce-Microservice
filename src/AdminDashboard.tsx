import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  Text,
  Title,
  Loader,
  Center,
  Group,
  ThemeIcon,
} from "@mantine/core";
import { IconUsers } from "@tabler/icons-react";
import { IconPackage, IconShoppingCart, IconCoinRupee, IconAlertTriangle } from "@tabler/icons-react";
import SalesGraph from "./SalesGraph";
import { gettotalamountApi, gettotalordersApi } from "./api/orderapi";
import { getlowstockproducts, getCount } from "./api/productapii";
import RecentOrders from "./RecentOrders";
import AdminPanelNavbar from "./AdminPanelNavbar";

const AdminDashboard = () => {
  const [totalProducts, setTotalProducts] = useState<number>(0);
  const [totalOrders, setTotalOrders] = useState<number>(0);
  const [totalRevenue, setTotalRevenue] = useState<number>(0);
  const [lowStockProducts, setLowStockProducts] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [pRes, oRes, rRes, lsRes] = await Promise.all([
        getCount(),
        gettotalordersApi(),
        gettotalamountApi(),
        getlowstockproducts(),
      ]);

      setTotalProducts(pRes.data);
      setTotalOrders(oRes.data);
      setTotalRevenue(rRes.data);
      setLowStockProducts(lsRes.data);
    } catch (error) {
      console.error("Dashboard error", error);
    } finally {
      setLoading(false);
    }
  };

  // Helper to format currency professionally
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  };

  if (loading) {
    return (
      <Center h="100vh">
        <Loader color="blue" size="xl" type="bars" />
      </Center>
    );
  }

  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <AdminPanelNavbar />
      
      <Container size="xl" py="xl">
        <Title order={2} mb="lg" fw={800} style={{ letterSpacing: "-1px" }}>
          Dashboard Overview
        </Title>

        <Grid gutter="lg">
          {/* Total Products */}
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatsCard 
                label="Total Products" 
                value={totalProducts} 
                icon={<IconPackage size={24} />} 
                color="blue" 
            />
          </Grid.Col>

          {/* Total Orders */}
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatsCard 
                label="Total Orders" 
                value={totalOrders} 
                icon={<IconShoppingCart size={24} />} 
                color="teal" 
            />
          </Grid.Col>

          {/* Total Revenue */}
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatsCard 
                label="Total Revenue" 
                value={formatCurrency(totalRevenue)} 
                icon={<IconCoinRupee size={24} />} 
                color="indigo" 
            />
          </Grid.Col>

          {/* Low Stock */}
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatsCard 
                label="Low Stock Alerts" 
                value={lowStockProducts} 
                icon={<IconAlertTriangle size={24} />} 
                color="red"
                isAlert={lowStockProducts > 0}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
           <StatsCard 
    label="Total Users" 
    value="17"
    icon={<IconUsers size={24} />} 
    color="orange"                 
    isAlert={false}                
/>
          </Grid.Col>
        </Grid>
      </Container>
      <SalesGraph />
      <RecentOrders />  
    </div>
  );
};

// Reusable Professional Card Component
interface StatsCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  isAlert?: boolean;
}

const StatsCard = ({ label, value, icon, color, isAlert }: StatsCardProps) => (
  <Card 
    shadow="sm" 
    padding="xl" 
    radius="md" 
    withBorder 
    style={{ 
        overflow: 'hidden',
        transition: 'transform 0.2s ease',
    }}
  >
    <Group justify="space-between">
      <div>
        <Text size="xs" c="dimmed" fw={700} tt="uppercase">
          {label}
        </Text>
        <Text fw={800} size="xl" mt={4}>
          {value}
        </Text>
      </div>
      <ThemeIcon 
        color={color} 
        variant="light" 
        size={48} 
        radius="md"
      >
        {icon}
      </ThemeIcon>
    </Group>
    
    {isAlert && (
      <Text size="xs" c="red" mt="sm" fw={500}>
        Action required immediately
      </Text>
    )}
  </Card>
);

export default AdminDashboard;