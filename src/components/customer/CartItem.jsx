import { TbShoppingCart, TbTrash, TbPlus, TbMinus } from "react-icons/tb";

const CartItem = ({ item, onIncrement, onDecrement, onRemove }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem 1.25rem", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
    <div style={{ width: 48, height: 48, borderRadius: "var(--border-radius-md)", background: "var(--color-background-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      {item.image
        ? <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "var(--border-radius-md)" }} />
        : <TbShoppingCart size={20} style={{ color: "var(--color-text-tertiary)" }} />
      }
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <p style={{ fontSize: 14, fontWeight: 500, margin: "0 0 2px", color: "var(--color-text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.name}</p>
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0 }}>₹{item.price.toFixed(2)} each</p>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <button onClick={() => onDecrement(item.id)} style={{ width: 28, height: 28, padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <TbMinus size={14} />
      </button>
      <span style={{ fontSize: 14, fontWeight: 500, minWidth: 24, textAlign: "center", color: "var(--color-text-primary)" }}>{item.qty}</span>
      <button onClick={() => onIncrement(item.id)} style={{ width: 28, height: 28, padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <TbPlus size={14} />
      </button>
    </div>
    <p style={{ fontSize: 14, fontWeight: 500, margin: 0, minWidth: 72, textAlign: "right", color: "var(--color-text-primary)" }}>₹{(item.price * item.qty).toFixed(2)}</p>
    <button onClick={() => onRemove(item.id)} style={{ width: 28, height: 28, padding: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-danger)" }}>
      <TbTrash size={16} />
    </button>
  </div>
);

export default CartItem;