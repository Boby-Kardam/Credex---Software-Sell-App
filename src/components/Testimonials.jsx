export default function Testimonials() {
    const testimonials = [
      {
        name: "Rahul Gupta",
        role: "CTO",
        company: "Gupta Inc.",
        quote: "SoftSell helped us recover 60% of our unused license costs. The process was incredibly smooth!"
      },
      {
        name: "Michael Chen",
        role: "IT Director",
        company: "Global Solutions",
        quote: "We've sold over 50 licenses through SoftSell. Their valuation was fair and payments were prompt."
      }
    ];
  
    return (
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-cards">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial">
              <p className="quote">"{testimonial.quote}"</p>
              <div className="author">
                <p className="name">{testimonial.name}</p>
                <p className="role">{testimonial.role}, {testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }