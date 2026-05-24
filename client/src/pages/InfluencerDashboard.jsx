function InfluencerDashboard() {
  return (
    <div className="p-10">

      <h1 className="text-4xl mb-10">
        Influencer Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-5">

        <div className="bg-slate-800 p-5 rounded-xl">
          <h2>Total Followers</h2>
          <p className="text-3xl">12K</p>
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          <h2>Total Earnings</h2>
          <p className="text-3xl">₹25K</p>
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          <h2>Collaborations</h2>
          <p className="text-3xl">15</p>
        </div>

        <div className="bg-slate-800 p-5 rounded-xl">
          <h2>Pending Requests</h2>
          <p className="text-3xl">5</p>
        </div>

      </div>
    </div>
  );
}

export default InfluencerDashboard;