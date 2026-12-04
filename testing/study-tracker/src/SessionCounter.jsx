import { useState } from "react";

function SessionCounter() {
  const [counter, setCounter] = useState(0);

  function handleAdd() {
    setCounter((c) => c + 1);
  }

  function handleSubs() {
    setCounter((c) => Math.max(0, c - 1));
  }
  return (
    <div>
      <p>Jumlah sesi belajar kamu saat ini:</p>
      <p>{counter}</p>
      <button onClick={handleSubs}>-</button>
      <button onClick={handleAdd}>+</button>
    </div>
  );
}

export default SessionCounter;
