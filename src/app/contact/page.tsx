import React from "react";

export default function ContactUs() {
  const cardDetails = [
    { icon: "bi-box-fill", text: "Delivery, order or return" },
    { icon: "bi-box-arrow-in-right", text: "Help with signing in" },
    { icon: "bi-amazon", text: "Prime" },
    { icon: "bi-tablet", text: "Kindle, Fire, Alexa, or devices" },
    { icon: "bi-play-circle-fill", text: "eBooks, Prime Video, Music, Games" },
    {
      icon: "bi-credit-card-2-back-fill",
      text: "Payments, charges or gift cards",
    },
    { icon: "bi-lock-fill", text: "Address, security & privacy" },
    { icon: "bi-person-circle", text: "Memberships & subscriptions" },
    { icon: "bi-universal-access", text: "Accessibility" },
    { icon: "bi-question-circle", text: "Something else" },
    { icon: "bi-envelope-slash", text: "Report suspicious activity" },
  ];
  return (
    <>
      {/* HEADER SECTION */}
      <div style={{ backgroundColor: "#007185", padding: "40px 0" }}>
        <div className="container">
          <h2 style={{ color: "white", fontWeight: "700" }}>
            Welcome to Amazon Customer Service
          </h2>
          <h5 style={{ color: "white", marginBottom: "30px" }}>
            We can help you take care of most things here. Sign in to get
            started.
          </h5>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {cardDetails.map((item, index) => (
              <div className="col" key={index}>
                <div className="card help-card h-100 border-0 shadow-sm">
                  <div className="card-body d-flex align-items-center gap-3">
                    <i
                      className={`bi ${item.icon}`}
                      style={{ fontSize: "20px" }}
                    />
                    <p className="m-0" style={{ fontSize: "14px" }}>
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="container mt-4">
        <div className="row">
          {/* LEFT SIDE */}
          <div className="col-md-3">
            <h5 className="mb-3">All help Topics</h5>

            <ul className="list-unstyled">
              {[
                "Take Quick Actions",
                "Where's my stuff",
                "Shipping and Delivery",
                "Return & Refunds",
                "Managing your Account",
                "Security & Privacy",
                "Payment, Pricing & Promotions",
                "Device & Digital Solutions",
                "Amazon Business Accounts",
                "Other topics & Help sites",
              ].map((item, i) => (
                <li
                  key={i}
                  style={{
                    fontWeight: "bolder",
                    padding: "10px 10px",
                    cursor: "pointer",
                    fontSize: "14px",
                    color: i === 0 ? "white" : "black",
                    backgroundColor: i === 0 ? "#007185" : "transparent",
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-md-9">
            <div className="row g-3">
              {[
                "Track your Package",
                "Return items you ordered",
                "Check status of a refund",
                "Track your Return",
                "Manage your Amazon Prime Membership",
                "Amazon Settlement",
                "Update your payment method",
                "Get Product Support",
                "Prime Video",
                "Amazon Music",
              ].map((item, i) => (
                <div className="col-md-6" key={i}>
                  <div className="card help-card border-0 shadow-sm h-100">
                    <div className="card-body">{item}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .help-card {
          cursor: pointer;
        }

        .help-card:hover {
          background-color: #f3f3f3;
          box-shadow: 0 6px 18px rgba(0,0,0,0.12);
        }

        ul li:hover {
          background-color: #f6f6f6;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}
