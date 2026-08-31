import { useState } from "react";
function StatusBadge ({status}) {
 const statusStyle = {
    Online: {
        backgroundColor: "green",
        padding: "20px",
        color: "white"
    },
    Ofline: {
        backgroundColor: "red",
        padding: "20px",
        color: "white"
    } 
 }
 const currentStyle = statusStyle[status];
 return(
    <>
    <div className="background: red" style={{color: currentStyle.color}}>
      Status Badge: {status.toUpperCase()}
      </div>
    </>
 )
}
export default StatusBadge