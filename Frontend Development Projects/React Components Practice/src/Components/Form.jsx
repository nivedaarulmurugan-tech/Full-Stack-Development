
import { useState } from "react";

function Form({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "" || description.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    onAdd({
      id: Date.now(),
      title: title,
      description: description,
      category: "Skincare"
    });

    setTitle("");
    setDescription("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Your Beauty Product</h2>

      <input
        type="text"
        placeholder="Enter product name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Enter product description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add Product</button>
    </form>
  );
}

export default Form;
