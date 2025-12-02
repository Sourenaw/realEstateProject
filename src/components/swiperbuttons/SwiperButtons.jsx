import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";
import { useSwiper } from "swiper/react";

function SwiperButtons(){
    const swiper = useSwiper()
    return (
      <div className="flex gap-2">
        <button onClick={() => swiper.slidePrev()} className="transition duration-300 border border-blue-800 text-blue-800 rounded-full p-2 hover:bg-blue-600 hover:text-white hover:border-white cursor-pointer">
          <MdArrowBackIosNew />
        </button>
        <button onClick={() => swiper.slideNext()} className="transition duration-300 border border-blue-800 text-blue-800 rounded-full p-2 hover:bg-blue-600 hover:text-white hover:border-white cursor-pointer">
          <MdArrowForwardIos />
        </button>
      </div>
    );
}
export default SwiperButtons