import "./App.css";
import React, { useState } from "react";
import QueueForm from "./components/QueueForm";

function App() {
  const [queue, setQueue] = useState([]);

  const addToQueue = (customer) => {
    // Function to add a customer to the queue
  };

  const updateStatus = (id, newStatus) => {
    // Function to update the status of a customer in the queue
  };

  const removeFromQueue = (id) => {
    // Function to remove a customer from the queue
  };
  return (
    <div>
      <h1 className="font-bold text-xl text-blue-700">
        Queue Management System
      </h1>
      <p className="font-md mt-8 font-bold">
        Handle your customers Efficiently
      </p>
      <div className="flex flex-col-2 gap-10 mt-12">
        <QueueForm onAdd={addToQueue} />
      </div>
    </div>
  );
}

export default App;
