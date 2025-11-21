import React from "react";
import icon1 from "../assets/icon1.png";

const Wchus: React.FC = () => {
  return (
    <section id="why" className="w-full bg-white/90 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-20 px-4 lg:grid-cols-2">

        {/* ================= LEFT SECTION ================= */}
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-[#4b5164]">Why choose us</p>
          <h2 className="mt-4 text-4xl font-semibold text-ink leading-tight">
            Reliable door-to-door service built specifically for the UK → India corridor.
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4b5164]">
            From pick-up at your doorstep in the UK to delivery at the
            recipient’s address in India, we take care of everything
            for you, ensuring a hassle-free experience.
          </p>
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="space-y-12">

          {/* Feature 1 */}
          <div className="flex items-start gap-6 rounded-3xl border border-[#e3e7ef] bg-haze/60 p-6">
            <img
              src={icon1}
              alt="icon"
              className="h-14 w-14 object-contain"
            />

            <div>
              <h3 className="text-xl font-semibold text-ink">
                Affordable and Transparent Pricing
              </h3>

              <p className="mt-2 max-w-md text-[17px] leading-relaxed text-[#4b5164]">
                Our £4 per kg rate is the lowest in the UK, with no hidden
                charges. What you see is what you pay, ensuring that you get
                the best value for your cargo.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start gap-6 rounded-3xl border border-[#e3e7ef] bg-haze/60 p-6">
            <img
              src={icon1}
              alt="icon"
              className="h-14 w-14 object-contain"
            />

            <div>
              <h3 className="text-xl font-semibold text-ink">
                Customs Duty and Handling Included
              </h3>

              <p className="mt-2 max-w-md text-[17px] leading-relaxed text-[#4b5164]">
                Our service includes customs duties and handling at no extra
                cost, ensuring there are no surprises along the way.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-start gap-6 rounded-3xl border border-[#e3e7ef] bg-haze/60 p-6">
            <img
              src={icon1}
              alt="icon"
              className="h-14 w-14 object-contain"
            />

            <div>
              <h3 className="text-xl font-semibold text-ink">
                Free Boxes and Packing Materials
              </h3>

              <p className="mt-2 max-w-md text-[17px] leading-relaxed text-[#4b5164]">
                At our UK warehouse, we provide free boxes and packing materials
                to secure your items, giving you peace of mind throughout the
                shipping process.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= WHY CHOOSE US ================= */}
      <div className="mt-16 text-center">
        <h2 className="text-3xl font-semibold text-ink">Minimalist operations, maximal clarity.</h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#4b5164]">
          We believe in offering the <strong>cheapest cargo shipping from the UK to India by air</strong>,
          with no hidden charges. Our transparent pricing ensures you get the best rate,
          £4 per kg, with reliable, door-to-door service. We put your needs first,
          ensuring a smooth and hassle-free shipping experience every time.
        </p>
      </div>
    </section>
  );
};

export default Wchus;
