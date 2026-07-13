import Image from "next/image";
import React from "react";

export default function AboutUs() {
  return (
    <>
      {/* 1st Section */}
      <div
        style={{
          backgroundColor: "#232f3e",
          color: "white",
          padding: "80px 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h1>About Us</h1>
          <p className="lead">
            We have four principles: customer obsession rather than competitor
            focus, passion for invention, commitment to operational excellence,
            and long-term thinking. We strive to be Earth’s most
            customer-centric company, Earth’s best employer, and Earth’s safest
            place to work.
          </p>
        </div>
      </div>

      {/* 2nd Section */}
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <Image
              src="/aboutUs.png"
              width={600}
              height={400}
              alt="Our Story"
              className="img-fluid rounded"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>
          <div className="col-md-6">
            <h2>Our Story</h2>
            <p>
              Founded with a vision to make online shopping simple and
              accessible, our company serves millions of customers worldwide.
            </p>
            <p>
              We focus on customer satisfaction, innovation, and delivering
              quality products at competitive prices.
            </p>
          </div>
        </div>
      </div>

      {/* 3rd section */}
      <div className="bg-light py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3">
              <h2>10M+</h2>
              <p>Customers</p>
            </div>
            <div className="col-md-3">
              <h2>50+</h2>
              <p>Countries</p>
            </div>
            <div className="col-md-3">
              <h2>100K+</h2>
              <p>Products</p>
            </div>
            <div className="col-md-3">
              <h2>24/7</h2>
              <p>Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4th Section */}
      <div className="container py-5">
        <h2 className="text-center mb-5">Our Values</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5>Customer First</h5>
                <p>
                  We start with the customer and work backwards in everything we
                  do.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5>Innovation</h5>
                <p>
                  We continuously improve and create new solutions for our
                  customers.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5>Trust</h5>
                <p>
                  Building long-term relationships through transparency and
                  reliability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5th Section */}
      <div
        style={{
          backgroundColor: "#febd69",
          padding: "50px 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h2>Join Our Journey</h2>
          <p>
            Discover how we're making shopping easier and more convenient every
            day.
          </p>
          <button className="btn btn-dark">Learn More</button>
        </div>
      </div>
    </>
  );
}
