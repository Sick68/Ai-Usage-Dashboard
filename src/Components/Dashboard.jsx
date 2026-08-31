import StatCard from "./StatCard"
import StatusBadge from "./StatusBage.jsx";
import AgentList from "./AgenList.jsx";
import Chat from "./Chat.jsx"
import Counter from "./Counter.jsx";
import MessageComposer from "./MessageComposer.jsx";
import responseButton from "./responseButton.jsx";
import AvgResLentency from "./AvgResLatency.jsx";
import TokenUsageAnalyzers from "./TokenUsageAnalyzer.jsx";
import SuccessRate from "./SuccessRate.jsx";
function Dashboard() {
    return (
        <>
        <h2 className = "text-2xl font-bold text-slate-900 mb-6" >Welcome to the Dashboard</h2>
        <div className = "grid grid-cols-2 gap-6">
        <StatCard
        value="120"
        title="Total Requests"
        /> 
         <StatCard
        value="$4.82"
        title="Coast Per Request"
        /> 
        <div className="flex gap-20 mb-8">
        <AvgResLentency></AvgResLentency>
        <TokenUsageAnalyzers></TokenUsageAnalyzers>
        <SuccessRate></SuccessRate>
        </div>
        <StatusBadge
        status="Online"></StatusBadge>                              
        </div>
        <AgentList></AgentList>
        <Chat></Chat>
        <Counter></Counter>
        <MessageComposer></MessageComposer>
        <responseButton></responseButton>
        </>
        
    )
}
export default Dashboard;