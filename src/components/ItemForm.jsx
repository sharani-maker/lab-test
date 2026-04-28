import { useState } from "react";
import { addItem } from "../api/itemApi";

export default function ItemForm({ onRefresh }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    barcodeNumber: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addItem({
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      barcodeNumber: formData.barcodeNumber,
    });

    setFormData({
      name: "",
      description: "",
      price: "",
      barcodeNumber: "",
    });

    onRefresh();
  };

  return (
    <div>
      <h2>Add Item</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Item Name</label>
          <br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Description</label>
          <br />
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Price</label>
          <br />
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Barcode Number</label>
          <br />
          <input
            type="text"
            name="barcodeNumber"
            value={formData.barcodeNumber}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}