import { useState } from "react";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";
import Logo from "./Logo";

export default function App() {
  const [items, setItems] = useState([]);

  const handleAddItems = function (productToAdd) {
    return setItems(function (items) {
      return items.concat(productToAdd);
    });
  };

  const handleDeleteItem = function (id) {
    return setItems(function (items) {
      return items.filter(function (productToDelete) {
        return productToDelete.id !== id;
      });
    });
  };

  const handleToggleItem = function (id) {
    setItems(function (items) {
      return items.map(function (itemToToggle) {
        return itemToToggle.id === id
          ? { ...itemToToggle, packed: !itemToToggle.packed }
          : itemToToggle;
      });
    });
  };

  const handleClearList = function () {
    const confirmed = window.confirm(
      "Are you sure you want to delete all items",
    );

    if (confirmed) setItems([]);
  };

  return (
    <div className="app">
      <Logo />
      <Form handleAddItems={handleAddItems} />
      <PackingList
        items={items}
        handleDeleteItem={handleDeleteItem}
        handleToggleItem={handleToggleItem}
        handleClearList={handleClearList}
      />
      <Stats items={items} />
    </div>
  );
}
