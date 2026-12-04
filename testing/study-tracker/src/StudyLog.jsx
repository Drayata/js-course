import { useState } from "react";

function StudyLog() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();

    if (text.trim().length === 0) return;
    setItems((items) => [...items, { id: Date.now(), topic: text }]);
    setText("");
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button> tambah </button>
      {items.length !== 0 ? (
        <>
          <p>StudyLog kamu:</p>
          <ul>
            {items.map((item) => (
              <li key={item.id}>{item.topic}</li>
            ))}
          </ul>
        </>
      ) : (
        <p>Belum ada catatan</p>
      )}
    </form>
  );
}

export default StudyLog;
