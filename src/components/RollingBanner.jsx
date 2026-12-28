import { Fragment } from "react";
import duck from "../assets/duck-cursor.svg";
import duckVariant from "../assets/duck-cursor-link.svg";

const ducks = Array.from({ length: 16 }, (_, index) => index);

const RollingBanner = () => {
  return (
    <div className="rolling-banner" aria-hidden="true">
      <div className="rolling-track">
        {[0, 1].map((copy) => (
          <div
            className="rolling-group"
            key={copy}
          >
            {ducks.map((index) => (
              <Fragment key={index}>
                <span
                  className="rolling-duck-wrap"
                  style={{ "--swim-delay": `${(index % 7) * -0.18}s` }}
                >
                  <img
                    className="rolling-duck"
                    src={index % 4 === 2 ? duckVariant : duck}
                    alt=""
                  />
                </span>
                {(index + 1) % 4 === 0 && <span className="rolling-word">KIMINS</span>}
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RollingBanner;
