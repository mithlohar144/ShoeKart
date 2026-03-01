import image1 from "../Images/product1.png";
import image2 from "../Images/product2.png";
import image3 from "../Images/product3.png";
import image4 from "../Images/product4.png";
import image5 from "../Images/product5.png";
import React, { useState } from "react";

const Container = () => {
  const [activeBox, setActiveBox] = useState(null);

  const boxes = [
    { id: 1, image: image1 },
    { id: 2, image: image2 },
    { id: 3, image: image3 },
    { id: 4, image: image4 },
    { id: 5, image: image5 },
  ];

  const handleMouseEnter = (id) => {
    setActiveBox(id);
  };

  const handleMouseLeave = () => {
    setActiveBox(null);
  };

  return (
    <section className="New-Arrival">
      <div className="box1">
        {boxes.map((box) => (
          <div
            key={box.id}
            className={`box1-container${box.id} ${activeBox === box.id ? "slide-max" : ""
              } ${activeBox !== null && activeBox !== box.id ? "slide-min" : ""}`}
            onMouseEnter={() => handleMouseEnter(box.id)}
            onMouseLeave={handleMouseLeave}
          >
            <img src={box.image} alt="Industrial Solution Spotlight" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Container;
