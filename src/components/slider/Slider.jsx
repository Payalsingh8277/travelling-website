import React, { useRef } from 'react';
import  './slider.css'; // Import the CSS file for styling
const Slider = () => {
  const sliderRef = useRef(null);

  const handleClick = (direction) => {
    const slider = sliderRef.current;
    const items = slider.querySelectorAll('.item');
    if (direction === 'next') {
      slider.appendChild(items[0]);
    } else if (direction === 'prev') {
      slider.prepend(items[items.length - 1]);
    }
  };

  return (
    <main>
      
      <ul className="slider" ref={sliderRef}>
        {[
          { title: "Lossless Youths", image: "https://plus.unsplash.com/premium_photo-1661963054563-ce928e477ff3?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
          { title: "Estrange Bond", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
          { title: "The Gate Keeper", image: "https://images.unsplash.com/photo-1557690756-62754e561982?q=80&w=1819&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
          { title: "Last Trace Of Us", image: "https://plus.unsplash.com/premium_photo-1697729789803-48b0c82365ff?q=80&w=1661&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
          { title: "Urban Decay", image: "https://plus.unsplash.com/premium_photo-1697729789803-48b0c82365ff?q=80&w=1661&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
          { title: "The Migration", image: "" },
        ].map((item, i) => (
          <li
            key={i}
            className="item"
            style={{ backgroundImage: `url('${item.image}')` }}
          >
            <div className="content">
              <h2 className="title">"{item.title}"</h2>
              <p className="description">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi.
              </p>
              <button>Read More</button>
            </div>
          </li>
        ))}
      </ul>

      <nav className="nav">
        <button className="btn prev" onClick={() => handleClick('prev')}>◀</button>
        <button className="btn next" onClick={() => handleClick('next')}>▶</button>
      </nav>
    </main>
  );
};

export default Slider;
