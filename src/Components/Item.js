export default function Item({ ItemProp, handleDeleteItem, handleToggleItem }) {
  return (
    <li>
      <input
        type="checkbox"
        value={ItemProp.packed}
        onChange={function () {
          handleToggleItem(ItemProp.id);
        }}
      />
      <span style={ItemProp.packed ? { textDecoration: "line-through" } : {}}>
        {ItemProp.quantity} {ItemProp.description}
      </span>
      <button
        onClick={function () {
          handleDeleteItem(ItemProp.id);
        }}
      >
        ❌
      </button>
    </li>
  );
}
