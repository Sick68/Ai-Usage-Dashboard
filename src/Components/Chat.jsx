import ChatMessage from "./ChatMessage";
const messages = [
  {
    id: 1,
    role: "user",
    text: "What is RAG?"
  },
  {
    id: 2,
    role: "assistant",
    text: "RAG stands for Retrieval-Augmented Generation."
  },
  {
    id: 3,
    role: "user",
    text: "Why do we need retrieval?"
  },
  {
    id: 4,
    role: "assistant",
    text: "Retrieval allows the AI to access relevant external information."
  }
];

function Chat(){
    return(
        <>
        <div>
            {messages.map((message)=>(
            <ChatMessage
             key={message.id}
             message={message}>
            </ChatMessage>
            ))}
        </div>
        </>
    )
}
export default Chat