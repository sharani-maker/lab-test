import { useEffect, useState } from "react";
import { getItems } from "./api/itemApi";
import ItemForm from "./components/ItemForm";
import ItemCard from "./components/ItemCard";

export default function App() {
  const [items, setItems] = useState([]);

  const loadItems = async () => {
    const data = await getItems();
    setItems(data);
  };

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Item Manager</h1>

      <ItemForm onRefresh={loadItems} />

      <hr />

      <h2>Items</h2>

      {items.length === 0 ? (
        <p>No items found.</p>
      ) : (
        items.map((item) => (
          <ItemCard key={item._id} item={item} onRefresh={loadItems} />
        ))
      )}
    </div>
  );
}