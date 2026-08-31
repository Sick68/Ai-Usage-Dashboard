function StatCard ({value,title}) {
    return (
        <>
        <div className = "grid grid-cols-2 gap-6">
        <div className = "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className = " mt-2 text-3xl font-bold text-slate-900"  >{value}</h3>
        <p className = "text-2xl font-medium text-slate-500">{title}</p>
        </div>
        </div>
        </>
    )
}
export default StatCard;