import AgentCard from "./Agent Card";

const agent = [
    {
        id: 1,
        name: "Rag Assistant",
        type: "Retrieval",
        status: "online",
    },
    {
        id: 2,
        name: "Research Agent",
        type: "Research",
        status: "online",
    },
    {
       id: 3,
       name: "Code Agent",
       type: "Coding",
       status: "ofline",
    },

];

function AgentList(){
    return(
        <div className="space-y-3">
        {agent.map((agent)=>(
            <AgentCard
            key={agent.id}
            agent={agent}></AgentCard>
        ))}
        </div>
    )
}
export default AgentList;