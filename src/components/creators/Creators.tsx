import { memo } from "react";
import { GoRocket } from "react-icons/go";

const creatorsData = [
  { name: "Keepitreal", sales: "34.53 ETH", image: "/assets/g1.png" },
  { name: "DigiLab", sales: "32.13 ETH", image: "/assets/g2.png" },
  { name: "GravityOne", sales: "28.93 ETH", image: "/assets/g3.png" },
  { name: "Juanie", sales: "25.30 ETH", image: "/assets/g4.png" },
  { name: "BlueWhale", sales: "22.22 ETH", image: "/assets/g5.png" },
  { name: "Mr Fox", sales: "19.28 ETH", image: "/assets/g6.png" },
  { name: "Shroomie", sales: "34.53 ETH", image: "/assets/g7.png" },
  { name: "Robotica", sales: "34.53 ETH", image: "/assets/g8.png" },
  { name: "RustyRobot", sales: "34.53 ETH", image: "/assets/g9.png" },
  { name: "Animakid", sales: "34.53 ETH", image: "/assets/g10.png" },
  { name: "Dotgu", sales: "34.53 ETH", image: "/assets/g11.png" },
  { name: "Ghiblier", sales: "34.53 ETH", image: "/assets/g12.png" },
];

const Creators = () => {
  return (
    <section className="bg-[#2B2B2B]">
      <div className="max-w-[1050px] mx-auto py-20 px-6"> 
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-14">
          <div>
            <h2 className="font-semibold font-work text-white text-[38px]">
              Top Creators
            </h2>
            <p className="font-normal text-[22px] font-work text-white">
              Checkout Top Rated Creators on the NFT Marketplace
            </p>
          </div>
          <button className="flex items-center gap-3 bg-transparent border border-solid border-[#A259FF] py-4 px-8 rounded-2xl text-white font-work font-semibold cursor-pointer">
            <GoRocket className="text-[#A259FF]" size={20} /> View Rankings
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {creatorsData.map((creator, index) => (
            <div
              key={index}
              className="relative bg-[#3B3B3B] rounded-2xl p-4 flex sm:flex-row md:flex-col items-center sm:justify-between md:justify-start text-left md:text-center gap-4"
            >
              
              <span className="absolute top-4 left-4 bg-[#2B2B2B] text-white w-7 h-7 flex items-center justify-center rounded-full text-xs font-bold">
                {index + 1}
              </span>

              
              <img
                src={creator.image}
                alt={creator.name}
                className="w-16 h-16 rounded-full object-cover sm:ml-6 md:ml-0"
              />

              
              <div className="flex-1">
                <h3 className="text-white font-semibold text-base md:text-lg">
                  {creator.name}
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Total Sales:{" "}
                  <span className="text-white font-medium">
                    {creator.sales}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Creators);
