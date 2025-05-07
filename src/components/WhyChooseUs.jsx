export default function WhyChooseUs() {
    const benefits = [
      {
        title: "Best Prices",
        description: "We offer competitive rates based on current market demand",
        icon: "🏆"
      },
      {
        title: "Fast Payments",
        description: "Get paid within 3 business days after verification",
        icon: "⚡"
      },
      {
        title: "Secure Process",
        description: "Bank-level security for all your transactions",
        icon: "🔒"
      },
      {
        title: "Dedicated Support",
        description: "Our team is available to help at every step",
        icon: "👨‍💻"
      }
    ];
  
    return (
      <section className="why-choose-us">
        <h2>Why Choose SoftSell?</h2>
        <div className="benefits">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }