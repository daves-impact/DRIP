// import React from 'react';

export default function Hero() {
  return (
    <>
      <div className=" bg-gradient-to-r from-[#cdad95] via-[#d2b69f] to-[#997761] w-full h-screen grid grid-cols-3">
        <div className="flex justify-center items-center slide-in-bottom">
          <h1 className="text-black slide-in-bottom open-sans">
            <span className="text-5xl font-black ">The Future</span>
            <br /> <span className="font-light text-2xl">Of Hydration</span>
          </h1>
        </div>
        <div className="w-full flex justify-center items-center slide-in-bottom fixed top-20">
          <img
            src="./images/drip.png"
            alt="Description"
            className="mt-10 h-140 transition-transform duration-500 ease-in-out transform hover:scale-110 hover:rotate-2"
          />
        </div>
        <div></div>
        <div className="flex flex-col items-start justify-center slide-in-bottom w-100">
          <h1 className="text-4xl font-bold text-black open-sans">UV-C</h1>
          <h2 className="text-black text-lg open-sans">Water Bottle</h2>
          <p className="text-black font-bold">
            Introducing our UV-C water bottle, the ultimate solution for clean,
            purified water on the go. With a button touch it purifies your water
            in 3 minutes ensuring safe and clean drinking water anywhere.
          </p>
        </div>
      </div>

      <div className=" bg-gradient-to-r from-[#cdad95] via-[#d2b69f] to-[#997761] w-full h-screen grid grid-cols-3">
        <div className="flex justify-center items-center appear-left">
          <h1 className="text-black slide-in-bottom open-sans">
            <span className="text-5xl font-black ">Sleek</span>
            <br /> <span className="font-light text-2xl">Design</span>
          </h1>
        </div>
        <div></div>
        <div className="flex flex-col items-start justify-center appear-right w-100">
          <p className="text-black font-bold">
            Immerse yourself in the sleek and sophisticated design of our
            stainless steel water bottle featuring an engraved DRIP logo
          </p>
        </div>
      </div>
    </>
  );
}
