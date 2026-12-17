import Star from "./assets/etoile.png";
import { useEffect, useState } from "react";
import Header from "./components/Header";
import Mathimage from "./assets/fond-maths-4k.png";

function App() {
  return (
    <>
      <div className="container">
        <Header />
        <main className="container-main-section">
          <div className="container-wallpaper-and-text-with-star">
            <div className="container-main-text-and-star">
              <div className="contain-main-text-and-button">
                <h1 className="main-text-h1">Montre nous tes skills !</h1>
                <button className="button-consult">Découvrir +</button>
              </div>
              <div className="contain-star">
                <img className="for-stars" src={Star} alt="star" />
              </div>
            </div>

            <div>
              <img className="image-math" src={Mathimage} alt="math image" />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
