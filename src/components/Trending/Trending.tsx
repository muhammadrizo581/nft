import { memo } from "react";
import robot from "../../assets/robot.png";
import trending_profile from "../../assets/trending-profile.svg";
import it1 from "../../assets/it1.png"
import it2 from "../../assets/it2.png"
import it3 from "../../assets/it3.png"
import qz1 from "../../assets/qz1.png"
import qz2 from "../../assets/qz2.png"
import qz3 from "../../assets/qz3.png"
import rb2 from "../../assets/rb2.png"
import rb3 from "../../assets/rb3.png"

const Trending = () => {
  return (
    <section className="bg-[#2B2B2B] text-white">
      <div className="max-w-[1074px] mx-auto px-3">
        <div className="mb-10">
          <h2 className="text-3xl font-semibold">Trending Collection</h2>
          <p className="text-gray-400 mt-2">
            Checkout Our Weekly Updated Trending Collection.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div>
            <img
              src={it1}
              alt="DSGN Animals"
              className="w-full h-72 object-cover rounded-2xl"
            />
            <div className="flex items-center justify-between mt-4">
              <img
                src={it2}
                alt="thumb"
                className="w-[100px] h-[100px] object-cover rounded-xl"
              />
              <img
                src={it3}
                alt="thumb"
                className="w-[100px] h-[100px] object-cover rounded-xl"
              />
              <div className="w-[100px] h-[100px] bg-[#A259FF] rounded-xl flex items-center justify-center text-white font-bold font-mono">
                1025+
              </div>
            </div>
            <div className="mt-4">
              <p className="font-semibold text-lg">DSGN Animals</p>
              <div className="flex items-center gap-2 mt-1">
                <img
                  src={trending_profile}
                  alt="profile"
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-sm text-gray-400 font-semibold font-work">
                  MrFox
                </span>
              </div>
            </div>
          </div>

          <div className="">
            <img
              src={qz1}
              alt="Magic Mushrooms"
              className="w-full h-72 object-cover rounded-2xl"
            />
            <div className="flex items-center justify-between mt-4">
              <img
                src={qz2}
                alt="thumb"
                className="w-[100px] h-[100px] object-cover rounded-xl"
              />
              <img
                src={qz3}
                alt="thumb"
                className="w-[100px] h-[100px] object-cover rounded-xl"
              />
              <div className="w-[100px] h-[100px] bg-[#A259FF] rounded-xl flex items-center justify-center text-white font-bold font-mono">
                1025+
              </div>
            </div>
            <div className="mt-4">
              <p className="font-semibold text-lg">Magic Mushrooms</p>
              <div className="flex items-center gap-2 mt-1">
                <img
                  src={trending_profile}
                  alt="profile"
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-sm text-gray-400 font-semibold font-work">
                  Shroomie
                </span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <img
              src={robot}
              alt="Disco Machines"
              className="w-full h-72 object-cover rounded-2xl"
            />
            <div className="flex items-center justify-between mt-4">
              <img
                src={rb2}
                alt="thumb"
                className="w-[100px] h-[100px] object-cover rounded-xl"
              />
              <img
                src={rb3}
                alt="thumb"
                className="w-[100px] h-[100px] object-cover rounded-xl"
              />
              <div className="w-[100px] h-[100px] bg-[#A259FF] rounded-xl flex items-center justify-center text-white font-bold font-mono">
                1025+
              </div>
            </div>
            <div className="mt-4">
              <p className="font-semibold text-lg">Disco Machines</p>
              <div className="flex items-center gap-2 mt-1">
                <img
                  src={trending_profile}
                  alt="profile"
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-sm text-gray-400 font-semibold font-work">
                  BeKind2Robots
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Trending);
