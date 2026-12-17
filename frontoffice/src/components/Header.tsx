import Logo from "../assets/icone.svg";
import Burger from "../assets/burger-fond-sombre.svg";
import { useEffect, useState } from "react";

export default function header() {
  const [burgerview, setBurgerview] = useState(false);
  return (
    <>
      <header className="header-container">
        <img src={Logo} width={60} alt="logo" />

        <div
          className={`container-elements-in-burger ${burgerview ? "open" : ""}`}
        >
          <div className="container-x">
            <p
              onClick={() => setBurgerview((prev) => !prev)}
              className="text-for-close"
            >
              X
            </p>
          </div>
          <ul className="align-items-in-header-mobile">
            <div className="container-text">
              <li className="text-in-header">Jouer</li>
              <p className="for-bottom-in-burger-text"></p>
            </div>
            <div className="container-text">
              <li className="text-in-header">Classement</li>
              <p className="for-bottom-in-burger-text"></p>
            </div>
            <div className="container-text">
              <li className="text-in-header">A propos</li>
              <p className="for-bottom-in-burger-text"></p>
            </div>
          </ul>
        </div>

        <div className="container-button">
          <button className="login-button">Connexion</button>
        </div>

        <div className="container-burger">
          <img
            onClick={() => setBurgerview((prev) => !prev)}
            src={Burger}
            width={53}
            alt="mobile burger"
          />
        </div>
      </header>
    </>
  );
}
