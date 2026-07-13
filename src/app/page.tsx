import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
   var carousels = [
    {
      image: 'carousel/c1.png',
      text: "Banner 1",
    },
    {
      image: 'carousel/c2.png',
      text: "Banner 2",
    },
    {
      image:'carousel/c3.png',
      text: "Banner 3",
    },
    {
      image: 'carousel/c4.png',
      text: "Banner 4",
    },
    {
      image: 'carousel/c5.png',
      text: "Banner 5",
    },
  ];
  var offerCards = [
    {
      image: 'offers/o1.png',
      title: "Most-loved travel essentials",
      offer: "Starting from INR 1549",
    },
    {
      image: 'offers/o2.png',
      title: "Deals on top categories",
      offer: "Starting from INR 1779",
    },
    {
      image: 'offers/o3.png',
      title: "Level up your PC here",
      offer: "Starting from INR 22500",
    },
    {
      image: 'offers/o4.png',
      title: "Gaming merchandise",
      offer: "Starting from INR 5779",
    },
    {
      image: 'offers/o5.png',
      title: "Level up your beauty routine",
      offer: "Starting from INR 1449",
    },
    {
      image: 'offers/o6.png',
      title: "Gear up to get fit",
      offer: "Starting from INR 1559",
    },
    {
      image: 'offers/o7.png',
      title: "Level up your gaming",
      offer: "Starting from INR 2399",
    },
    {
      image: 'offers/o8.png',
      title: "Most-loved watches",
      offer: "Starting from INR 5879",
    },
  ];
  return (
    <>
      {/* CAROUSEL SECTION */}
      <div
        id="amazonCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          {carousels.map((carousel, index) => (
            <div
              className={`carousel-item ${index === 0 ? "active" : ""}`}
              key={index}
            >
              <img
                src={carousel.image}
                className="d-block w-100"
                style={{ height: "400px", objectFit: "cover" }}
                alt="banner"
              />
            </div>
          ))}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#amazonCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#amazonCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* CATEGORY DEALS SECTION */}
      <div className="container my-5">
        <div className="row g-4">
          {offerCards.map((card, index) => (
            <div className="col-md-3" key={index}>
              <div className="card h-100">
                <img src={card.image} className="card-img-top" alt="" />
                <div className="card-body">
                  <h5>{card.title}</h5>
                  <p>{card.offer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
