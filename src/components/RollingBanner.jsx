import duck from "../assets/duck-cursor.svg";
import duckVariant from "../assets/duck-cursor-link.svg";

const ducks = Array.from({ length: 24 }, (_, index) => index);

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
              <img
                className="rolling-duck"
                key={index}
                src={index % 4 === 2 ? duckVariant : duck}
                alt=""
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RollingBanner;
