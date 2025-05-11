import React from 'react';

const images = [
  { src: 'https://plus.unsplash.com/premium_photo-1697729422411-a2553ae5bd0d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmFqYXN0aGFufGVufDB8fDB8fHww', alt: 'Beautiful Landscape', caption: 'Mountain View' },
  { src: 'https://plus.unsplash.com/premium_photo-1697729422411-a2553ae5bd0d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmFqYXN0aGFufGVufDB8fDB8fHww', alt: 'Cityscape at Night', caption: 'Night Lights' },
  { src: 'images/image3.jpg', alt: 'Abstract Art', caption: 'Modern Art Piece' },
  { src: 'images/image4.jpg', alt: 'Wildlife Photo', caption: 'Kingfisher Bird' },
  { src: 'images/image5.jpg', alt: 'Food Photography', caption: 'Delicious Pasta' },
  { src: 'images/image6.jpg', alt: 'Portrait Photo', caption: 'Smiling Face' },
  { src: 'images/image7.jpg', alt: 'Beach Sunset', caption: 'Sunset on the Coast' },
  { src: 'images/image8.jpg', alt: 'Forest Path', caption: 'Nature Trail' },
];

const Gallery = () => {
  return (
    <div className="max-w-screen-xl mx-auto px-4 py-10  bg-slate-300">
      <h1 className="text-4xl font-bold text-center text-blue-600 relative mb-8">
        Moments Captured
        <span className="block w-16 h-1 bg-blue-600 mx-auto mt-2 rounded"></span>
      </h1>

      <div className="text-center max-w-2xl mx-auto text-gray-600 text-lg mb-12 space-y-4 px-2">
        <p>
          Welcome to our gallery! Here, we showcase a collection of moments and visuals that tell a story.
          Each image is a window into a different experience, capturing beauty, emotion, and unique perspectives.
        </p>
        <p>
          Hover over an image to see a subtle effect, and click (if functionality is added later) to view it in more detail.
          We hope you enjoy exploring this curated selection.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {images.map((img, index) => (
          <div
            key={index}
            className={`relative bg-gray-300 rounded-lg shadow-md overflow-hidden transform transition duration-400 hover:-translate-y-2 hover:shadow-xl opacity-100 animate-fade-in-up`}
            style={{ animationDelay: `${0.1 * index}s`, animationFillMode: 'forwards' }}
          >
            <div className="relative group">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0  bg-opacity-30 opacity-0 group-hover:opacity-100 transition duration-300 z-0" />
            </div>
            <div className="relative z-10 text-center p-4 text-gray-800 bg-white">
              {img.caption}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
