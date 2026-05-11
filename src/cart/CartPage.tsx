import React, { useEffect, useState } from 'react';
import {
  Container, Text, Title, Button, Card, Image,
  Group, Stack, Loader, Center, Divider, ActionIcon, Paper
} from '@mantine/core';
import {
  IconShoppingBag, IconChevronRight,
  IconLock, IconPlus, IconMinus
} from '@tabler/icons-react';
import Navbar from '../components/navbar/Navbar';

import { getCurrentUserApi } from '../api/userapi';
import { createOrderApi } from '../api/orderapi';

import {
  getCartByUserApi,
  addToCartApi,
  removeFromCartApi
} from '../api/cartapi';


interface User {
  id: number;
  name: string;
  email: string;
}

interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

const CartPage = () => {
  const [user, setUser] = useState<User | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  
  const loadCart = async (userId: number) => {
    try {
      const res = await getCartByUserApi(userId);

      
      const formattedData: CartItem[] = (res.data || []).map((item: any) => ({
        productId: item.productId ?? item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        imageUrl: item.imageUrl
      }));

      setCartItems(formattedData);
      console.log("Cart Data:", formattedData);

    } catch (err) {
      console.error(err);
    }
  };

  
  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login to view your cart");
        setLoading(false);
        return;
      }

      try {
        const userData = await getCurrentUserApi();
        setUser(userData.data);

        console.log("User Data:", userData);

        await loadCart(userData.data.id);
      } catch (err) {
        setError("Session expired. Please login again.");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  
  const handleIncreaseQuantity = async (productId: number) => {
    if (!user) return;

    console.log("ADD:", productId, user.id);

    await addToCartApi(user.id, productId, 1);
    await loadCart(user.id);
  };

  
  const handleDecreaseQuantity = async (productId: number) => {
    if (!user) return;

    await removeFromCartApi(user.id, productId);
    await loadCart(user.id);
  };

  
  const handleRemoveItem = async (productId: number) => {
    if (!user) return;

    await removeFromCartApi(user.id, productId);
    await loadCart(user.id);
  };

  const handleCheckout = async () => {
    
    console.log("Initiating checkout...");
  if (!user) {
    return;
  }

  try {
    const paymentUrl = await createOrderApi(user.id);

    
    window.open(paymentUrl, "_blank");

  } catch (error) {
    console.error("Checkout failed", error);
  }
};

  
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  
  if (loading) {
    return (
      <>
        <Navbar />
        <Center style={{ height: '80vh' }}>
          <Loader color="blue" size="lg" type="dots" />
        </Center>
      </>
    );
  }

  
  if (error) {
    return (
      <>
        <Navbar />
        <Container size="xs" className="py-5 mt-5">
          <Paper shadow="sm" radius="md" p="xl" withBorder className="text-center">
            <Center className="mb-3">
              <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '50%' }}>
                <IconLock size={40} color="gray" />
              </div>
            </Center>
            <Title order={2}>{error}</Title>
            <Text c="dimmed" mt="sm">
              You need an active session to manage your items.
            </Text>
            <Button fullWidth mt="xl" color="dark" onClick={() => window.location.href = '/login'}>
              Go to Login
            </Button>
          </Paper>
        </Container>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <Container size="lg" className="py-5">

        {/* Header */}
        <Group justify="space-between" mb="lg">
          <Group>
            <IconShoppingBag size={30} />
            <Title>Your Cart</Title>
          </Group>

          {user && (
            <Text size="sm">
              Signed in as <b>{user.name}</b>
            </Text>
          )}
        </Group>

        <div className="row g-4">

          {/* 🛒 Cart Items */}
          <div className="col-lg-8">
            <Stack>

              {cartItems.length === 0 && (
                <Text c="dimmed">Your cart is empty</Text>
              )}

              {cartItems.map((item) => (
                <Card key={item.productId} withBorder radius="md">
                  <div className="row align-items-center">

                    <div className="col-3">
                      <Image src={item.imageUrl} radius="md" />
                    </div>

                    <div className="col-6">
                      <Text fw={600}>{item.name}</Text>

                      <Group mt="sm">

                        <ActionIcon
                          variant="light"
                          onClick={() => handleDecreaseQuantity(item.productId)}
                          disabled={item.quantity <= 1}
                        >
                          <IconMinus size={14} />
                        </ActionIcon>

                        <Text>{item.quantity}</Text>

                        <ActionIcon
                          variant="light"
                          onClick={() => handleIncreaseQuantity(item.productId)}
                        >
                          <IconPlus size={14} />
                        </ActionIcon>
                      </Group>

                      <Button
                        variant="subtle"
                        color="red"
                        size="xs"
                        mt="sm"
                        onClick={() => handleRemoveItem(item.productId)}
                      >
                        Remove
                      </Button>
                    </div>

                    <div className="col-3 text-end">
                      <Text fw={700}> ₹ { (item.price * item.quantity).toFixed(2) } </Text>
                    </div>

                  </div>
                </Card>
              ))}

            </Stack>
          </div>

          <div className="col-lg-4">
            <Paper p="lg" withBorder radius="md">
              <Title order={3}>Order Summary</Title>

              <Stack mt="md">
                <Group justify="space-between">
                  <Text>Subtotal</Text>
                  <Text>₹{total.toFixed(2)}</Text>
                </Group>

                <Group justify="space-between">
                  <Text>Shipping</Text>
                  <Text c="green">Free</Text>
                </Group>

                <Divider />

                <Group justify="space-between">
                  <Text fw={700}>Total</Text>
                  <Text fw={700}>₹{total.toFixed(2)}</Text>
                </Group>
              </Stack>

              <Button 
                fullWidth 
                mt="lg" 
                color="dark" 
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
              >
                Checkout <IconChevronRight size={16} />
              </Button>
            </Paper>
          </div>

        </div>
      </Container>
    </>
  );
};

export default CartPage;