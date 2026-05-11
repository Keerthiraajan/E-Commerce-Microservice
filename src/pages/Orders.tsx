
import React, { useEffect, useState } from 'react';
import { getAllOrdersApi } from '../api/orderapi';
import Navbar from '../components/navbar/Navbar';

interface OrderItem {
  productId: number;
  quantity: number;
  productName: string;
  imageUrl: string | null;
  price: number;
}

interface Order {
  orderId: number;
  status: string;
  totalAmount: number;
  createdAt: string;
  items: OrderItem[];
}

const statusBadge: Record<string, string> = {
  DELIVERED: 'success',
  PENDING: 'warning',
  CANCELLED: 'danger',
  PROCESSING: 'primary',
};

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const userId = 9;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getAllOrdersApi(userId);
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '40vh' }}>
        <Navbar />
        <div className="text-center text-muted">
          <div className="spinner-border spinner-border-sm me-2" role="status" />
          Loading orders...
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center text-muted" style={{ minHeight: '40vh' }}>
        <div style={{ fontSize: '2.5rem' }}>📦</div>
        <p className="mt-2 mb-0 fw-medium">No orders yet</p>
      </div>
    );
  }

  return (
    <div className="container py-4" style={{ maxWidth: '720px' }}>
      <Navbar />
      <h5 className="fw-semibold text-dark mb-4">Your Orders</h5>

      <div className="d-flex flex-column gap-4">
        {orders.map((order) => {
          const badgeVariant =
            statusBadge[order.status.toUpperCase()] ?? 'secondary';

          return (
            <div
              key={order.orderId}
              className="card border-0 shadow-sm rounded-4 overflow-hidden"
            >
              {/* Order Header */}
              <div className="card-header bg-light border-bottom d-flex justify-content-between align-items-center px-4 py-3">
                <div>
                  <p className="mb-0 fw-semibold text-dark" style={{ fontSize: '0.9rem' }}>
                    Order #{order.orderId}
                  </p>
                  <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="text-end">
                  <p className="mb-1 fw-bold text-dark" style={{ fontSize: '0.95rem' }}>
                    ₹{order.totalAmount.toLocaleString()}
                  </p>
                  <span className={`badge rounded-pill bg-${badgeVariant}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Items */}
              <div className="card-body px-4 py-0">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="d-flex align-items-center gap-3 py-3"
                    style={{
                      borderBottom:
                        index < order.items.length - 1
                          ? '1px solid #f0f0f0'
                          : 'none',
                    }}
                  >
                    <img
                      src={
                        item.imageUrl ||
                        'https://via.placeholder.com/56?text=No+Image'
                      }
                      alt={item.productName}
                      className="rounded-3 border"
                      style={{
                        width: '56px',
                        height: '56px',
                        objectFit: 'cover',
                        flexShrink: 0,
                      }}
                    />
                    <div className="flex-grow-1 overflow-hidden">
                      <p
                        className="mb-0 fw-medium text-dark text-truncate"
                        style={{ fontSize: '0.875rem' }}
                      >
                        {item.productName}
                      </p>
                      <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p
                      className="mb-0 fw-semibold text-dark flex-shrink-0"
                      style={{ fontSize: '0.875rem' }}
                    >
                      ₹{item.price.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;