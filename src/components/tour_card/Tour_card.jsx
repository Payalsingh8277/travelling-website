import React from 'react';
import './Tour_card.css'; 
import tourData from '../../utils/packageData'; // Assuming you have a data file with tour information

const Tour_card = () => {
  return (
    <div className="card-container">
      {tourData.map((tour) => (
        <div className="card" key={tour.id}>
          <img src={tour.image} alt={tour.title} />
          <div className="card-badge">{tour.duration}</div>
          <div className="card-content">
            <h2>{tour.title}</h2>
            <p className="location">{tour.location}</p>
            <div className="details">
              <ul>
                {tour.features1.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <ul>
                {tour.features2.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="includes">
              <p><span className="tick">✓</span> {tour.includes}</p>
            </div>
            <div className="price-info">
              <p className="price-disclaimer">This price is lower than the average price in June</p>
              <div className="price">
                <span className="amount">{tour.price}</span> /Person
                <p className="total-price">Total Price {tour.totalPrice}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Tour_card;
