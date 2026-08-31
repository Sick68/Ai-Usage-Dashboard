import { useState } from "react";

function MessageComposer(){
    const[message, setMessage] = useState("")
    
    function handleSend(){
        console.log(message);
        setMessage("");
    }

    return(
        <>
        <input
        className="bg-gray-300 text-white"
        type="text"
        placeholder="Type your Message"
        value={message}
        onChange={(e)=>setMessage(e.target.value)}>
        </input>
        <button
        onClick={handleSend}>
            send
        </button>
        </>
    )
}
export default MessageComposer