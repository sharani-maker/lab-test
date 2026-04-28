import { deleteItem } from "../api/itemApi";

export default function ItemCard({ item, onRefresh }) {
  const handleDelete = async () => {
    await deleteItem(item._id);
    onRefresh();
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "1rem",
        marginBottom: "1rem",
        borderRadius: "8px",
      }}
    >
      <h3>{item.name}</h3>

      <p>
        <strong>Description:</strong> {item.description}
      </p>

      <p>
        <strong>Price:</strong> Rs. {item.price}
      </p>

      <p>
        <strong>Barcode Number:</strong> {item.barcodeNumber}
      </p>

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}