import { useState } from "react";

function Counter() {
const [message, setMessage] = useState("");
  return (
    <>
      <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 border border-zinc-800 rounded-2xl w-48 shadow-xl mx-auto my-4">
        <input
  value={message}
  onChange={(e) => setMessage(e.target.value)}
/>
      </div>
    </>
  );
}

export default Counter;