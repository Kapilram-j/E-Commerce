import "../Css/Hero.css";
import hand_icon from "../Assets/hand_icon.png";
import arrow_png from "../Assets/arrow.png";
import hero_img from "../Assets/hero_image.png";

const Hero = ({ scrollToNew }) => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW ARRAIVALS ONLY</h2>
        <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <img src={hand_icon} alt="hand_icon" />
          </div>
          <p>Collections</p>
          <p>for everyone</p>
        </div>
        <div className="hero-latest-btn" onClick={scrollToNew}>
          <div>Latest Collextion</div>
          <img src={arrow_png} alt="arrow_icon" />
        </div>
      </div>
      <div className="hero-right">
        <img src={hero_img} alt="hero_image" />
      </div>
    </div>
  );
};

export default Hero;
