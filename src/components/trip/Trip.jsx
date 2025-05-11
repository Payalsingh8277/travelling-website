import React from 'react'
import './Trip.css' // Import the CSS file for styling

const Trip = () => {
  return (
<div className="section-container flex flex-col  p-4">
  <h2 className="section-title">Top Tour Packages For This Month</h2>
  <p className="section-description">
    Rajasthan's trusted tour and travels operator with five star ratings on tripadvisor. Book your travel packages to Rajasthan
    with us and enjoy your holidays with beautiful memories.
  </p>
  <div className="package-columns ">
    <div className="package-column ">
      <div className="column-title">Jaipur - Top Same Day Tours</div>
      <ul className="package-list">
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Samode Same Day Tour</div>
            <div className="package-price">₹1,799/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span> <span className="rating-score">4.5</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Shekhawati Same Day Tour</div>
            <div className="package-price">₹5,999/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">4.2</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Taj Mahal Agra Same Day</div>
            <div className="package-price">₹4,199/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">5.0</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Ajmer Pushkar Same Day T...</div>
            <div className="package-price">₹2,399/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">4.8</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Bhangarh Same Day</div>
            <div className="package-price">₹2,399/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">4.0</span>
          </div>
        </li>
      </ul>
    </div>
    <div className="package-column ">
      <div className="column-title">Top 1 to 5 Days Tours</div>
      <ul className="package-list">
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Jaipur City Tour 1 Day</div>
            <div className="package-price">₹1,749/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">5.0</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Ranthambhore &amp; Jaipur 5...</div>
            <div className="package-price">₹17,092/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">4.9</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Jaipur Jodhpur Tour 5 days</div>
            <div className="package-price">₹21,542/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">4.4</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Jaipur - Udaipur Tour 5 Da...</div>
            <div className="package-price">₹25,398/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">4.8</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Jaipur Tour Package 3 Days</div>
            <div className="package-price">₹10,452/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">5.0</span>
          </div>
        </li>
      </ul>
    </div>
    <div className="package-column ">
      <div className="column-title">Top 7 to 14 Days Tours</div>
      <ul className="package-list">
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Mount Abu with Rajasthan ...</div>
            <div className="package-price">₹43,619/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">5.0</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Jaipur Jaisalmer Udaipur ...</div>
            <div className="package-price">₹35,919/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">4.9</span>
          </div>
        </li>
        <li className="package-item">
          <div className="package-details">
            <div className="package-name">Jaipur Jodhpur Udaipur 6 -...</div>
            <div className="package-price">₹24,939/- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">★</span>
            <span className="rating-score">4.7</span>
          </div>
        </li>
        <li className="package-item coming-soon">
          <div className="package-details">
            <div className="package-name">Coming soon</div>
            <div className="package-price">₹.../- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">◎</span> <span className="rating-score">-</span>
          </div>
        </li>
        <li className="package-item coming-soon">
          <div className="package-details">
            <div className="package-name">Coming soon</div>
            <div className="package-price">₹.../- per person</div>
          </div>
          <div className="package-rating">
            <span className="icon">◎</span> <span className="rating-score">-</span>
          </div>
        </li>
      </ul>
    </div>
  </div>
</div>


  )
}

export default Trip
