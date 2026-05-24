function Dashboard() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Welcome To Sponser Dashboard</h1>

      <h3>Local Influencer Advertising Platform</h3>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <button>Create Campaign</button>
        <button>Find Influencers</button>
        <button>View Ads</button>
      </div>

      <br />

      <Link to="/">Logout</Link>
    </div>
  );
}
export default Dashboard;