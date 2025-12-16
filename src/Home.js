import React from "react";
import Product from "./Product";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <img
        className="home_image"
        src="https://m.media-amazon.com/images/I/61YjDWeVF9L._SX3000_.jpg"
        alt=""
      />

      {/* Product id, title, price, rating, image*/}
      <div className="home_row">
        <Product
          id="12345"
          title="Ring Battery Doorbell (newest model), Home or business security with Head-to-Toe video, Live View with Two-Way Talk, and Motion Detection & Alerts, Venetian Bronze"
          price={49.99}
          rating={5}
          image="https://m.media-amazon.com/images/I/31e3KhOEv0L._SR480,440_AC_.jpg"
        />
        <Product
          id="12345"
          title="Amazon Fire TV Stick HD (newest model), free and live TV, Alexa Voice Remote, smart home controls, HD streaming"
          price={18.99}
          rating={5}
          image="https://m.media-amazon.com/images/I/31N0MyhbYnL._SR480,440_AC_.jpg"
        />
      </div>

      <div className="home_row">
        <Product
          id="12345"
          title="Ring Battery Doorbell (newest model), Home or business security with Head-to-Toe video, Live View with Two-Way Talk, and Motion Detection & Alerts, Venetian Bronze"
          price={355.0}
          rating={5}
          image="https://m.media-amazon.com/images/I/41aAqohK-aL._SR480,440_AC_.jpg"
        />
        <Product
          id="12345"
          title="HexClad Hybrid Nonstick 12-Inch Frying Pan, Stay-Cool Handle, Dishwasher-Friendly, Oven-Safe Up to 900°F, Induction Ready, Compatible with All Cooktops"
          price={154.96}
          rating={5}
          image="https://m.media-amazon.com/images/I/41pW5fOBuEL._SR480,440_AC_.jpg"
        />
        <Product
          id="12345"
          title="Ninja CREAMi Scoop & Swirl Ice Cream and Soft Serve Maker, Sorbet, Milkshake, Frozen Yogurt, Low Calories Program & More, 13-in-1, Soft Serve Handle & (2) CREAMi 2-in-1 16oz Pints, NC701"
          price={279.96}
          rating={5}
          image="https://m.media-amazon.com/images/I/71yWhWhjgKL._AC_SX679_.jpg"
        />
      </div>
      <div className="home_row">
        <Product
          id="12345"
          title="Dell P2725H 27 16:9 IPS Computer Monitor Screen with DisplayPort and USB 3.0 Upstream Cables - New Model"
          price={11.96}
          rating={5}
          image="https://images-na.ssl-images-amazon.com/images/I/81DW7YSsFUL._AC_UL330_SR330,330_.jpg"
        />
      </div>
    </div>
  );
}

export default Home;
