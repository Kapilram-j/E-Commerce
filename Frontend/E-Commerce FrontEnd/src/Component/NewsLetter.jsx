import "../Css/NewsLetter.css"

const NewsLetter = () => {
  return (
    <div className="news-letter">
        <h1>Get Exclusive Offers On Your Email</h1>
        <p>Subscribe To Our NewsLetter Stay Updated</p>
         <div>
             <input type="email" placeholder="Enter Your Email"/>
             <button>subscribe</button>
         </div>
    </div>
  )
}

export default NewsLetter