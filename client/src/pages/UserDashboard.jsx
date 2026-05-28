function UserDashboard() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>User Dashboard</h1>

      <h3>Welcome User 😊</h3>

      <ul>
        <li>View Subscription</li>
        <li>Upgrade Plan</li>
        <li>Payment History</li>
      </ul>

      <a href="/plans">
        <button>View Plans</button>
      </a>
    </div>
  );
}

export default UserDashboard;