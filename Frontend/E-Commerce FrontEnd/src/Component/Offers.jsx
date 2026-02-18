import "../Css/Offers.css"
import exclusive_image from "../Assets/exclusive_image.png"

const Offers = () => {
  return (
    <div className="offers">
        <div className="offers-left">
            <h1>EXCLUSIVE</h1>
            <h1>Offers For You</h1>
            <p>Only On Best Seller Products</p>
            <button>Check Now</button>
        </div>
        <div className="offers-right">

            <img src={exclusive_image} alt="exclusive_img" />
            
        </div>
    </div>
  )
}

export default Offers