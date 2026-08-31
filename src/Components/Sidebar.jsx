import {useState} from "react"
function Sidebar() {
const[isOpen,setIsOpen] = useState(true)
    return (
        <>
        <aside className ={`${
            isOpen ? "w-64" : "w-16"
        } shrink-0 border-r border-slate-200 bg-white p-4 transition-all duration-300 ease-in-out`}
        >
        <button 
        onClick = {()=> setIsOpen(!isOpen)}
        className = "mb-6 rounded-lg bg-slate-900 px-3 py-2 text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
        >
        {isOpen ? "❌" : "☰"}
        </button>
        
        {isOpen && (
        <nav className = "space-y-2">
            
                <a href="#" className = "block rounded-lg bg-slate-900 px-4 py-3 text-white">Dashboard</a>
                <a href ="#" className = "block rounded-lg bg-slate-900 px-4 py-3 text-white">Agents</a>
                <a href="#" className = "block rounded-lg bg-slate-900 px-4 py-3 text-white">Knowledge</a>
                <a href="#" className = "block rounded-lg bg-slate-900 px-4 py-3 text-white">Analytics</a>
                <a href="#" className = "block rounded-lg bg-slate-900 px-4 py-3 text-white">Settings</a>
            
        </nav>
        )}
        </aside>
        </>
    )
}
export default Sidebar