function BrandDashboard() {
  return (
    <div className="p-10">

      <h1 className="text-4xl mb-10">
        Brand Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-5">

        <div className="bg-slate-800 p-5 rounded-xl">
          <h2>Total Campaigns</h2>
          <p className="text-3xl">8</p>
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          <h2>Influencers Contacted</h2>
          <p className="text-3xl">30</p>
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          <h2>Budget Spent</h2>
          <p className="text-3xl">₹80K</p>
        </div>

      </div>
    </div>
  );
}

export default BrandDashboard;