export default function HowItWorks() {
    const steps = [
      {
        title: "Upload License",
        description: "Tell us what software licenses you want to sell",
        icon: "📤"
      },
      {
        title: "Get Valuation",
        description: "We'll provide a fair market price within 24 hours",
        icon: "💰"
      },
      {
        title: "Get Paid",
        description: "Receive payment as soon as your license is verified",
        icon: "💳"
      }
    ];
  
    return (
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          {steps.map((step, index) => (
            <div key={index} className="step">
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }