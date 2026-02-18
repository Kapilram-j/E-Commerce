import { useRef } from "react";
import Hero from "../Component/Hero";
import NewCollections from "../Component/NewCollections";
import NewsLetter from "../Component/NewsLetter";
import Offers from "../Component/Offers";
import Popular from "../Component/Popular";
const Shop = () => {
  const newCollectionRef = useRef(null);

  return (
    <>
      <Hero
        scrollToNew={() =>
          newCollectionRef.current.scrollIntoView({ behavior: "smooth" })
        }
      />
      <Popular />
      <Offers />
      <div ref={newCollectionRef}>
        <NewCollections />
      </div>
      <NewsLetter />
    </>
  );
};
export default Shop;
