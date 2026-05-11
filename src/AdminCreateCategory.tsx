import React, { useState } from 'react';
import AdminPanelNavbar from './AdminPanelNavbar';
// Assuming your API file name/path based on your previous code
import { AddCategoryApi } from './api/productapii'; 

const AdminCreateCategory: React.FC = () => {
  const [categoryName, setCategoryName] = useState('');
  const [categoryDesc, setCategoryDesc] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryName.trim()) return;

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      
      await AddCategoryApi({
  name: categoryName,
  description: categoryDesc
});
      setMessage({ type: 'success', text: 'Category created successfully!' });
      setCategoryName('');
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to create category. Try again.' });
    } finally {
      setLoading(false);
    }
  };

  const styles: { [key: string]: React.CSSProperties } = {
    pageWrapper: {
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
      paddingBottom: '40px'
    },
    container: {
      maxWidth: '500px',
      margin: '50px auto',
      padding: '40px',
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      backgroundColor: '#fff',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    heading: {
      textAlign: 'center',
      fontSize: '28px',
      fontWeight: '600',
      marginBottom: '25px',
      color: '#111827'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#4b5563'
    },
    input: {
      padding: '12px',
      borderRadius: '8px',
      border: '1px solid #d1d5db',
      fontSize: '16px',
      outline: 'none',
      transition: 'border-color 0.2s'
    },
    button: {
      padding: '14px',
      backgroundColor: loading ? '#93c5fd' : '#2563eb',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      cursor: loading ? 'not-allowed' : 'pointer',
      fontSize: '16px',
      fontWeight: '600',
      marginTop: '10px',
      transition: 'background-color 0.2s'
    },
    message: {
      padding: '12px',
      borderRadius: '6px',
      textAlign: 'center',
      fontSize: '14px',
      marginBottom: '15px'
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <AdminPanelNavbar />
      
      <div style={styles.container}>
        <h2 style={styles.heading}>Create New Category</h2>

        {message.text && (
          <div style={{
            ...styles.message,
            backgroundColor: message.type === 'success' ? '#dcfce7' : '#fee2e2',
            color: message.type === 'success' ? '#166534' : '#991b1b',
            border: `1px solid ${message.type === 'success' ? '#bbf7d0' : '#fecaca'}`
          }}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Category Name</label>
            <input 
              style={styles.input}
              type="text"
              placeholder="e.g. Electronics, Home Decor..."
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Category Descprtion</label>
            <input 
              style={styles.input}
              type="text"
              
              onChange={(e) => setCategoryDesc(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            style={styles.button}
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Add Category'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminCreateCategory;