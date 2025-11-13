import React from "react";

const App = () => {
  return (
    <>
      <div className="h-screen flex justify-center items-center bg-neutral-900">

        <div className="p-10 rounded-2xl max-w-sm w-full 
                        bg-neutral-800 shadow-xl border border-neutral-700">

          <h1 className="text-3xl font-extrabold text-white text-center mb-3">
            Pro Plan
          </h1>

         
          <p className="text-gray-400 text-center leading-tight">
            Ideal for developers & startups  
            <br />
            who need performance & control
          </p>

         
          <div className="text-center mt-6">
            <span className="text-5xl font-extrabold text-red-500">
              ₹999
            </span>
            <span className="text-gray-400 text-sm"> / month</span>
          </div>

         
          <div className="mt-8 space-y-2 text-gray-300 text-sm">
            <p>✔ Unlimited Projects</p>
            <p>✔ 100 GB Storage</p>
            <p>✔ Priority Support</p>
          </div>

       
          <button
            className="mt-8 w-full bg-red-600 text-white py-3 rounded-lg
                       text-sm font-semibold 
                       hover:bg-red-700 active:scale-95 
                       transition-all duration-300 shadow-lg shadow-red-900/40"
          >
            Get Started
          </button>

        </div>
      </div>
    </>
  );
};

export default App;
