import React, { useState, useEffect } from 'react';
import { getAllCategoriesApi, AddproductApi } from './api/productapii';
import AdminPanelNavbar from "./AdminPanelNavbar";

type Attribute = {
  key: string;
  value: string;
};

type Category = {
  id: number;
  name: string;
};

type FormData = {
  name: string;
  description: string;
  price: string;
  stock: string;
  categoryId: string;
  attributes: Attribute[];
};

const AdminCreateProduct: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: '',
    attributes: [{ key: '', value: '' }]
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getAllCategoriesApi();
        setCategories(data);
      } catch (error) {
        console.error("Failed to load categories");
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAttributeChange = (index: number, field: keyof Attribute, value: string) => {
    // FIXED: Non-mutating update using map
    setFormData(prev => ({
      ...prev,
      attributes: prev.attributes.map((attr, i) => 
        i === index ? { ...attr, [field]: value } : attr
      )
    }));
  };

  const addAttribute = () => {
    setFormData(prev => ({
      ...prev,
      attributes: [...prev.attributes, { key: '', value: '' }]
    }));
  };

  const removeAttribute = (index: number) => {
    setFormData(prev => ({
      ...prev,
      attributes: prev.attributes.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const attributesMap = formData.attributes.reduce((acc: Record<string, string>, attr) => {
      if (attr.key && attr.value) {
        acc[attr.key] = attr.value;
      }
      return acc;
    }, {});

    try {
      const randomImageUrl = `https://picsum.photos/200?random=${Math.floor(Math.random() * 1000)}`;
      await AddproductApi(
        formData.name,
        formData.description,
        Number(formData.price),
        Number(formData.stock),
        Number(formData.categoryId),
        randomImageUrl,
        attributesMap
      );
      alert("Product Created!");
    } catch (error) {
      console.error("Error creating product", error);
    }
  };

  const styles: { [key: string]: React.CSSProperties } = {
    pageWrapper: {
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
      paddingBottom: '40px'
    },
    container: {
      maxWidth: '750px',
      margin: '20px auto',
      padding: '40px',
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      backgroundColor: '#fff',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    heading: {
      textAlign: 'center',
      fontSize: '32px',
      fontWeight: '600',
      marginBottom: '30px',
      color: '#000'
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
      fontSize: '16px',
      fontWeight: '500',
      color: '#374151'
    },
    input: {
      padding: '12px',
      borderRadius: '6px',
      border: '1px solid #d1d5db',
      fontSize: '15px',
      outline: 'none'
    },
    row: {
      display: 'flex',
      gap: '12px',
      alignItems: 'center'
    },
    submitBtn: {
      padding: '14px',
      backgroundColor: '#2563eb', // Matches blue in image
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '600'
    },
    removeBtn: {
      padding: '10px 15px',
      backgroundColor: '#ff4d4d',
      color: '#fff',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '18px'
    },
    addBtn: {
      padding: '12px',
      backgroundColor: '#10b981', // Matches green in image
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '600'
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <AdminPanelNavbar />
      <div style={styles.container}>
        <h2 style={styles.heading}>Create Product</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Product Name</label>
            <input style={styles.input} name="name" value={formData.name} onChange={handleChange} required />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <textarea style={{...styles.input, height: '100px'}} name="description" value={formData.description} onChange={handleChange} required />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Price</label>
            <input style={styles.input} type="number" name="price" value={formData.price} onChange={handleChange} required />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Initial Stock</label>
            <input style={styles.input} type="number" name="stock" value={formData.stock} onChange={handleChange} required />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Category</label>
            <select style={styles.input} name="categoryId" value={formData.categoryId} onChange={handleChange} required>
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id.toString()}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Specifications / Attributes</label>
            {formData.attributes.map((attr, index) => (
              <div key={index} style={styles.row}>
                <input
                  style={{...styles.input, flex: 1}}
                  placeholder="Key (e.g. RAM)"
                  value={attr.key}
                  onChange={(e) => handleAttributeChange(index, 'key', e.target.value)}
                />
                <input
                  style={{...styles.input, flex: 1}}
                  placeholder="Value (e.g. 8GB)"
                  value={attr.value}
                  onChange={(e) => handleAttributeChange(index, 'value', e.target.value)}
                />
                <button type="button" style={styles.removeBtn} onClick={() => removeAttribute(index)}>
                  ✕
                </button>
              </div>
            ))}

            <button type="button" style={styles.addBtn} onClick={addAttribute}>
              + Add Attribute
            </button>
          </div>

          <button type="submit" style={styles.submitBtn}>
            Create Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminCreateProduct;