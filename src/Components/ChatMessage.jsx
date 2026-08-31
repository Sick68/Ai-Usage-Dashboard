function ChatMessage({ message }) {
  const isUser = message?.role?.toLowerCase() === "user";

  return (
    <>
      <div className={`flex flex-col p-4 my-2 rounded-xl border transition-all ${
        isUser 
          ? "bg-indigo-950/40 border-indigo-500/30 items-end text-right" 
          : "bg-zinc-900 border-zinc-800 items-start text-left"
      }`}>
        <h3 className="text-xs font-semibold tracking-wider text-indigo-400 uppercase mb-1">
          {message.role}
        </h3>
        <h4 className="text-sm font-normal text-zinc-100 leading-relaxed whitespace-pre-wrap">
          {message.text}
        </h4>
      </div>
    </>
  );
}

export default ChatMessage;