function Plans() {

  const plans = [
    {
      name: "Basic",
      price: "$10/month",
    },
    {
      name: "Pro",
      price: "$20/month",
    },
    {
      name: "Enterprise",
      price: "$50/month",
    },
  ];

  const buyPlan = (planName) => {
    alert(`${planName} Plan Purchased Successfully`);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Subscription Plans</h1>

      {plans.map((plan, index) => (
        <div
          key={index}
          style={{
            border: "1px solid gray",
            padding: "20px",
            marginBottom: "20px",
            width: "250px",
          }}
        >
          <h2>{plan.name}</h2>

          <h3>{plan.price}</h3>

          <button onClick={() => buyPlan(plan.name)}>
            Buy Plan
          </button>
        </div>
      ))}
    </div>
  );
}

export default Plans;