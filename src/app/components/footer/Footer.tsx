import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer
      className="text-center text-lg-start bg-dark bg-body-tertiary text-muted"
      data-bs-theme="dark"
    >
      {/* BACT TO TOP */}
      <section className="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
        <div className="container text-center text-md-start mt-5">
          <div className="row mt-3">
            <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-4">Get to know us</h6>
              <p>
                <Link href="#!" className="text-reset">
                  Careers
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Blog
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  About Amazon
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Investor Relations
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Amazon Device
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Amazon Science
                </Link>
              </p>
            </div>
            <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-4">
                Make Money with Us
              </h6>
              <p>
                <Link href="#!" className="text-reset">
                  Sell products on Amazon
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Sell on Amazon Business
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Sell Apps on Amazon
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Become a Affiliate
                </Link>
              </p>
            </div>
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-4">
                Amazon Payment products
              </h6>
              <p>
                <Link href="#!" className="text-reset">
                  Amazon Business Cards
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Shop with points
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Reload your balance
                </Link>
              </p>
              <p>
                <Link href="#!" className="text-reset">
                  Amazon Currency Cnverter
                </Link>
              </p>
            </div>
            <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
              <h6 className="text-uppercase fw-bold mb-4">Contact</h6>
              <p>
                <i className="fas fa-home me-3"></i> New York, NY 10012, US
              </p>
              <p>
                <i className="fas fa-envelope me-3"></i>
                sample@example.com
              </p>
              <p>
                <i className="fas fa-phone me-3"></i> + 01 234 567 88
              </p>
              <p>
                <i className="fas fa-print me-3"></i> + 01 234 567 89
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Copyright */}
      <div
        className="text-center p-4"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}
      >
        © 2026 Copyright:
        <Link className="text-reset fw-bold" href="#">
          Amazoon.com
        </Link>
      </div>
    </footer>
  );
}
