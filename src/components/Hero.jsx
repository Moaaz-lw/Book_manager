import React from "react";
import "../App.css";

function Hero() {
  return (
    <section className="hero-section text-white min-vh-100 d-flex align-items-center position-relative overflow-hidden">
      <div className="hero-bg-gradient position-absolute top-0 start-0 w-100 h-100" />

      <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100" />

      <div className="container position-relative z-1 py-5" dir="ltr">
        <div className="row align-items-center">
          <div className="col-12 col-md-8 col-lg-6 text-start">
            <span className="badge rounded-pill bg-sky-mint text-graphine px-3 py-2 mb-3 fs-6">
              Smart Book Management App
            </span>

            <h1 className="display-4 fw-bold lh-base mb-3 text-gold">
              Organize Your Digital Library <br />
              <span>. . . MZED Series</span>
            </h1>

            <p className="lead text-light opacity-75 mb-4 fs-5">
              Book Manager helps you track your reading progress, categorize
              your favorite books, and analyze your reading goals in one place
              with a sleek Graphine interface.
            </p>

            <div className="d-flex flex-wrap gap-3 justify-content-start">
              <button className="btn bg-sky-mint text-graphine fw-bold px-4 py-3 btn-lg shadow-sm">
                Get Started
              </button>
              <button className="btn btn-outline-sky-mint text-sky-mint fw-bold px-4 py-3 btn-lg">
                Explore Features
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
