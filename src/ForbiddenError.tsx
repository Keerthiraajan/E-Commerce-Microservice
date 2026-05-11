import React from "react";
import { Button, Container, Paper, Text, Title } from "@mantine/core";
import { useNavigate } from "react-router-dom";

const ForbiddenError = () => {
  const navigate = useNavigate();

  return (
    <Container
      size="sm"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper
        shadow="md"
        radius="lg"
        p="xl"
        withBorder
        style={{
          textAlign: "center",
          width: "100%",
        }}
      >
        <Title order={1} c="red">
          403
        </Title>

        <Text fw={700} size="lg" mt="sm">
          Access Denied
        </Text>

        <Text c="dimmed" mt="xs">
          You do not have permission to access this page.
        </Text>

        <Button
          mt="xl"
          radius="md"
          onClick={() => navigate("/products")}
        >
          Go To Products
        </Button>
      </Paper>
    </Container>
  );
};

export default ForbiddenError;