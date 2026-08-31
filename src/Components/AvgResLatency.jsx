function AvgResLentency(){
    return(
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between relative w-52 h-44">
  <div className="flex justify-between items-start">
    <span className="text-3xl font-bold text-slate-900">420ms</span>
    <span className="bg-amber-50 text-xl p-2 rounded-xl">⚡</span>
  </div>
  <div className="text-slate-500 font-medium text-lg leading-tight mt-4">
    Avg Response<br />Time
  </div>
</div>
    )

}

export default AvgResLentency