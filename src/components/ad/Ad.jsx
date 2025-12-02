import { MdArrowBackIos } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import logoImage from "../../assets/images/z-logo-default-visual-refresh.svg";
import { IoHammerOutline } from "react-icons/io5";
import { LiaBathSolid, LiaBedSolid, LiaHouseDamageSolid } from "react-icons/lia";
import { TfiRulerAlt2 } from "react-icons/tfi";
import { IoIosArrowForward } from "react-icons/io";
import { useState } from "react";
import { SwiperSlide , Swiper } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import SliderPhotoSwiperButtons from "../sliderPhotoSwiperButtons/SliderPhotoSwiperButtons";


function Ad(props){
    const navigateHome = useNavigate();
    const [isActiveMoreDesc , setIsActiveMoreDesc] = useState(false)

    const backHandler = () => {
      navigateHome("/buy");
    };

    const moreDescHandler = () => {
      {isActiveMoreDesc ? setIsActiveMoreDesc(false) : setIsActiveMoreDesc(true)}
    }

    return (
      <div className="w-full h-full py-4 max-w-[1500px] m-auto">
        <div className="bg-gray-100 border flex flex-col border-gray-400 w-[90%] m-auto rounded-2xl overflow-hidden">
          {/* header section */}
          <div
            id="header"
            className="h-20 bg-gray-100 border-b border-gray-400 flex justify-between items-center px-8"
          >
            <div
              onClick={backHandler}
              className="flex items-center gap-1 transition-all duration-150 text-gray-500 text-xl cursor-pointer hover:text-black"
            >
              <MdArrowBackIos size="24px" />
              Back and Search
            </div>
            <div>
              <img src={logoImage} />
            </div>
          </div>

          {/* picture section */}
          {/* for big screen */}
          <div
            id="picures"
            className="w-[90%] h-120 mx-auto my-4 rounded-xl overflow-hidden hidden xl:flex gap-2"
          >
            {/* title image */}
            <div className="h-full w-1/2">
              <img
                src={props.TitleImage}
                className="object-cover w-full h-full"
              />
            </div>
            {/* images */}
            <div className="h-full w-1/2 flex flex-wrap gap-1 justify-center items-center">
              <img
                src={props.bg1Image}
                className="object-cover w-[49.6%] h-[50%]"
              />
              <img
                src={props.bg2Image}
                className="object-cover w-[49.6%] h-[50%]"
              />
              <img
                src={props.bg3Image}
                className="object-cover w-[49.6%] h-[50%]"
              />
              <img
                src={props.bg4Image}
                className="object-cover w-[49.6%] h-[50%]"
              />
            </div>
          </div>
          {/* for small screen */}
          <div
            id="picures"
            className="w-[90%] h-120 mx-auto my-4 rounded-xl overflow-hidden flex xl:hidden gap-2"
          >
            <Swiper pagination={true} modules={[Pagination]}>
              <SliderPhotoSwiperButtons />
              <SwiperSlide>
                <img
                  src={props.TitleImage}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src={props.bg1Image}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src={props.bg2Image}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src={props.bg3Image}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src={props.bg4Image}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
            </Swiper>
          </div>
          {/* info section */}
          <div id="info" className="w-[90%] mx-auto flex flex-col gap-1">
            <div className="flex flex-col gap-1">
              <h2 className="font-bold text-2xl">{props.price}</h2>
              <p className="text-[17px]">{props.address}</p>
            </div>
            <div className="flex gap-1 my-2 flex-wrap mb-4 ">
              <div className="w-full h-14 bg-gray-200 border border-gray-400 border-l-8 border-l-blue-700 hover:scale-102 transition-all duration-150 rounded-lg flex items-center gap-2 px-3">
                <LiaHouseDamageSolid />
                Residential, Single Family Residence
              </div>
              <div className="w-full h-14 bg-gray-200 border border-gray-400 border-l-8 border-l-blue-700 hover:scale-102 transition-all duration-150 rounded-lg flex gap-4 justify-start items-center px-3">
                <div className="flex items-center gap-1">
                  <LiaBedSolid />
                  Beds : <b>{props.beds}</b>
                </div>
                <div className="flex items-center gap-1">
                  <LiaBathSolid />
                  Baths : <b>{props.baths}</b>
                </div>
              </div>
              <div className="w-full h-14 bg-gray-200 border border-gray-400 border-l-8 border-l-blue-700 hover:scale-102 transition-all duration-150 rounded-lg flex gap-1 items-center px-3">
                <IoHammerOutline />
                Year : Built in<b>{props.year}</b>
              </div>
              <div className="w-full h-14 bg-gray-200 border border-gray-400 border-l-8 border-l-blue-700 hover:scale-102 transition-all duration-150 rounded-lg flex gap-1 items-center px-3">
                <TfiRulerAlt2 />
                sqft : <b>{props.sqft}</b>
              </div>
            </div>
            <div>
              <div className="mb-4 h-full">
                <h1
                  onClick={moreDescHandler}
                  className="font-medium text-lg h-full flex gap-1 items-center cursor-pointer mb-2 underline transition-all duration-150 underline-offset-4 hover:underline-offset-1 w-28"
                >
                  More Info{" "}
                  <IoIosArrowForward
                    className={`transition-all duration-150 ${
                      isActiveMoreDesc ? "rotate-90" : ""
                    }`}
                  />
                </h1>
                {isActiveMoreDesc ? `${props.desc}` : ""}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}
export default Ad