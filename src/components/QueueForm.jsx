import { useState } from "react";

export default function QueueForm({ onAdd }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    //validation
    if (!name.trim() || !service.trim) return;
    onAdd({ name, service });
    setName("");
    setService("");
  };
  return (
    <div>
      <h2 className="font-bold text-2xl ">Queue Form</h2>
      <form onSubmit={handleSubmit}>
        <h2>Add to Queue</h2>
        <div></div>
      </form>
    </div>
  );
}
