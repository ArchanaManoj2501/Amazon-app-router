"use client";

import Link from "next/link";
import CartCount from "../CartCount";

export default function Header() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
        <div className="container-fluid d-flex align-items-center">
          <div className="d-flex align-items-center gap-3">
            <Link className="navbar-brand nav-hover fs-3 mb-0" href="/">
              <i className="bi bi-emoji-smile-fill pe-2"></i>
              Amazon
            </Link>
          </div>
          <form className="d-flex flex-grow-1 mx-3">
            <div className="input-group">
              <input
                className="form-control"
                placeholder="Search here"
                style={{
                  backgroundColor: "#f6f6f6a4",
                  color: "rgba(0, 0, 0, 0.934)",
                }}
                // onChange={onSearchChange}
              />
              <button className="btn btn-warning">
                <i className="bi bi-search"></i>
              </button>
            </div>
          </form>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="navbar-brand ">
            <span className="d-block small">Hello, Archana</span>
          </div>
        </div>
      </nav>
      <nav
        className="navbar navbar-dark"
        style={{ backgroundColor: "rgb(55, 53, 53)" }}
      >
        <div className="container-fluid">
          <button
            className="navbar-toggler nav-hover"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasDarkNavbar"
            aria-controls="offcanvasDarkNavbar"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon fw-bolder"></span>
            <span className="text-white">All</span>
          </button>
          <Link className="navbar-brand nav-hover fs-6" href="/">
            Home
          </Link>
          <Link className="navbar-brand nav-hover fs-6" href="/product">
            Products
          </Link>
          <Link className="navbar-brand nav-hover fs-6" href="/about">
            About Us
          </Link>
          <Link className="navbar-brand nav-hover fs-6" href="/contact">
            Contact Us
          </Link>
          <Link
            className="navbar-brand nav-hover fs-6 position-relative d-flex align-items-center"
            href="/cart"
          >
            <i className="bi bi-cart3 fs-4 me-1"></i>
            Cart
            <CartCount />
          </Link>
          <div
            className="offcanvas offcanvas-start text-bg-dark"
            tabIndex={-1}
            id="offcanvasDarkNavbar"
            aria-labelledby="offcanvasDarkNavbarLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasDarkNavbarLabel">
                👤 Hello, Archana Manoj
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div
              className="offcanvas-body"
              style={{
                backgroundColor: "#f6f6f6",
                color: "rgba(0, 0, 0, 0.934)",
              }}
            >
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                <li className="nav-item">
                  <h4>Digital Content & Devices</h4>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Prime Video
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Amazon Music
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Kindle E-Reader & Books
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Amazon Appstore
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Prime Video
                  </Link>
                </li>
                <li className="nav-item">
                  <h4>Shop by Department</h4>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Electronics
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Computer
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Smart Home
                  </Link>
                </li>
                <li className="nav-item">
                  <h4>Programs & Features</h4>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Gift Cards
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Shop by Interest
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Amazon Live
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    International Shopping
                  </Link>
                </li>
                <li className="nav-item">
                  <h4>Help & Settings</h4>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Your Account
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    🌐 English
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    🇮🇳India
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    style={{ color: "black" }}
                    href="/"
                  >
                    Customer service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
