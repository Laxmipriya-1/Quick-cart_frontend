import React from 'react'

const GammingBanner = () => {
  return (
    

    <div className="w-full flex justify-center px-4 py-10">
      <div className="max-w-6xl w-full bg-gray-100 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        
        
        <div className="w-full md:w-1/4 flex justify-center">
          <img
            src="data:image/webp;base64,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"
            alt="Speaker"
            className="max-w-[180px]"
          />
        </div>

       
        <div className="w-full md:w-2/4 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Level Up Your{" "}
            <span className="text-orange-500">Gaming Experience</span>
          </h1>

          <p className="text-gray-600 mt-4">
            From immersive sound to precise controls — everything you need to win.
          </p>

          <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-medium transition">
            Buy now →
          </button>
        </div>

        
        <div className="w-full md:w-1/4 flex justify-center">
          <img
            src="https://m.media-amazon.com/images/I/41jJqYp4ZBL._AC_SR290,290_.jpg"
            alt="Game Controller"
            className="max-w-[200px]"
          />
        </div>

      </div>
    </div>
  
  );
};


 
export default GammingBanner