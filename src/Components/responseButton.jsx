import { useState } from "react";


function responseButton(){
    const[isLoading, setIsLoading] = useState(false);
    
    return (
        <>
        <button
        onClick={()=> {isLoading && <p>Thinking....</p>}}></button>
        </>
    )
}
export default responseButton