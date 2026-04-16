import React, { useState, useEffect } from 'react';
import { orderApi } from '../api/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await orderApi.getAll();
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div style={{ padding: '20px' }}>Loading orders...</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Your Orders</h1>
      {orders.length === 0 ? (
        <div style={{ padding: '40px 0' }}>
          <h2>You haven't placed any orders yet.</h2>
        </div>
      ) : (
        orders.map(order => (
          <div key={order.id} style={{ border: '1px solid #ddd', borderRadius: '8px', marginBottom: '20px', overflow: 'hidden', background: 'white' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', background: '#f0f2f2', borderBottom: '1px solid #ddd', fontSize: '12px' }}>
              <div>
                <p style={{ color: '#565959', textTransform: 'uppercase' }}>Order Placed</p>
                <p>{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p style={{ color: '#565959', textTransform: 'uppercase' }}>Total</p>
                <p>${order.totalAmount.toFixed(2)}</p>
              </div>
              <div>
                <p style={{ color: '#565959', textTransform: 'uppercase' }}>Ship To</p>
                <p style={{ color: '#007185' }}>Default User</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: '#565959', textTransform: 'uppercase' }}>Order # {order.id}</p>
                <p style={{ color: '#007185' }}>View order details</p>
              </div>
            </div>
            <div style={{ padding: '20px' }}>
              <h3 style={{ marginBottom: '15px' }}>Status: {order.status}</h3>
              {order.orderItems.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                  <img src={item.product.imageUrl} alt={item.product.name} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
                  <div>
                    <p style={{ color: '#007185', fontWeight: 'bold' }}>{item.product.name}</p>
                    <p style={{ fontSize: '13px' }}>Quantity: {item.quantity}</p>
                    <button className="btn-primary" style={{ width: 'auto', padding: '5px 15px', marginTop: '10px', fontSize: '12px' }}>
                      Buy it again
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
