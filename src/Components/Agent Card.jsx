function AgentCard({agent}){
    const isOnline = agent.status === "online";

    return(
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
        <div>
        <h3 className="font-semibold text-slate-900">{agent.name}</h3>
        <p className="text-sm text-slate-500">
          {agent.type}
        </p>
        </div>
        <span 
        className={`rounded-full px-3 py-1 text-xs font-medium ${
            
         isOnline 
         ? "bg-green-100 text-green-700" : "bg-slate-400 text-slate-300"
        }`}
        >
        {isOnline ? "Online": "Ofline"}
      </span>
        </div>
    )
}
export default AgentCard