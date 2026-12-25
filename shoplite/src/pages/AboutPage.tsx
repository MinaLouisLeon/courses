import { Accordion } from "../components/Accordion.tsx";
import { FAR_FEE, FREE_FROM, NEAR_FEE } from "../lib/delivery.ts";
import { formatEGP } from "../lib/money.ts";

const TEAM = [
  ["Nour", "Buying: chooses and tests every product"],
  ["Karim", "Delivery and warehouse"],
  ["Mariam", "Customer support"],
] as const;

export function AboutPage() {
  return (
    <>
      <title>About ShopLite</title>
      <div className="col-lg-9">
        <h1 className="h2">About ShopLite</h1>
        <p className="lead">ShopLite started in 2024 in Alexandria with one idea: good desk gear shouldn't be hard to find in Egypt. Today we deliver to every governorate.</p>
      </div>

      <section aria-labelledby="tour-title" className="my-5">
        <h2 id="tour-title" className="h4">Take the tour</h2>
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="ratio ratio-16x9 rounded-3 overflow-hidden bg-dark">
              <video controls width="640" height="360" poster="/media/product-tour-poster.jpg" preload="metadata">
                <source src="/media/product-tour.webm" type="video/webm" />
                <source src="/media/product-tour.mp4" type="video/mp4" />
                <track kind="captions" src="/media/product-tour.en.vtt" srcLang="en" label="English" default />
                <track kind="subtitles" src="/media/product-tour.ar.vtt" srcLang="ar" label="العربية" />
                <p>
                  Your browser can't play this video. <a href="/media/product-tour.mp4">Download the tour (MP4)</a>.
                </p>
              </video>
            </div>
          </div>
          <div className="col-lg-4">
            <Accordion
              defaultOpen={[]}
              items={[
                {
                  title: "Read the transcript",
                  content: "Welcome to ShopLite. We pick every product ourselves and test it on our own desks. Order before 3 pm and your parcel leaves the same day. Free delivery on orders of 1,000 EGP or more.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="delivery" className="my-5">
        <h2 id="delivery" className="h4">Delivery and returns</h2>
        <div className="table-responsive position-relative col-lg-8">
          <table className="table">
            <caption>Delivery times and prices</caption>
            <thead>
              <tr><th scope="col">Area</th><th scope="col">Time</th><th scope="col">Price</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Cairo, Alexandria and Giza</th><td>1–2 days</td><td>{formatEGP(NEAR_FEE)}</td></tr>
              <tr><th scope="row">Other governorates</th><td>3–5 days</td><td>{formatEGP(FAR_FEE)}</td></tr>
            </tbody>
            <tfoot>
              <tr><td colSpan={3}>Free delivery on orders of {formatEGP(FREE_FROM)} or more.</td></tr>
            </tfoot>
          </table>
        </div>
        <p>You can return any product within <strong>14 days</strong> in its original box. We collect it for free.</p>
      </section>

      <section aria-labelledby="team-title" className="my-5">
        <h2 id="team-title" className="h4 mb-3">Our team</h2>
        <ul className="list-unstyled row row-cols-1 row-cols-sm-3 g-3">
          {TEAM.map(([name, role]) => (
            <li className="col" key={name}>
              <div className="card h-100">
                <div className="card-body">
                  <h3 className="h6 card-title">{name}</h3>
                  <p className="card-text small mb-0">{role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
