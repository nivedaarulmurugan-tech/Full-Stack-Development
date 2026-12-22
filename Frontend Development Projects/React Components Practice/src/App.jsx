
import { useState } from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Card from "./Components/Card";
import Button from "./Components/Button";
import Form from "./Components/Form";
import "./App.css";

function App() {
  const [cards, setCards] = useState([
    {
      id: 1,
      title: "Vitamin C Serum",
      description: "Brightens skin and improves uneven skin tone.",
      category: "Skincare"
    },
    {
      id: 2,
      title: "Hydrating Face Cream",
      description: "Keeps your skin soft, smooth and moisturized.",
      category: "Skincare"
    },
    {
      id: 3,
      title: "Rose Lip Balm",
      description: "Provides soft and nourished lips.",
      category: "Lip Care"
    }
  ]);

  function addCard(newCard) {
    setCards([...cards, newCard]);
  }

  function showMessage() {
    alert("Welcome to NYKKA BEAUTY!");
  }

  return (
    <div>
      <Header
        title="NYKKA BEAUTY"
        subtitle="Glow Begins With You ✨"
      />

      <main className="container">
        <h2>Our Beauty Collection</h2>

        <Button
          text="Discover Your Glow"
          onClick={showMessage}
        />

        <div className="card-container">
          {cards.map((card) => (
            <Card
              key={card.id}
              title={card.title}
              description={card.description}
              category={card.category}
            />
          ))}
        </div>

        <Form onAdd={addCard} />
      </main>

      <Footer year="2026" name="NYKKA BEAUTY" />
    </div>
  );
}

export default App;
