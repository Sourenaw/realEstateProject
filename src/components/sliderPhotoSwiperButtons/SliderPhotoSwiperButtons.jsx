import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useSwiper } from "swiper/react";

function SliderPhotoSwiperButtons(){
    const swiper = useSwiper()
    return (
      <>
        <div className="absolute z-50 top-56 left-2 text-white">
          <button onClick={() => swiper.slidePrev() }>
            <IoIosArrowBack size="35px" />
          </button>
        </div>
        <div className="absolute z-50 top-56 right-2 text-white">
          <button onClick={() => swiper.slideNext()}>
            <IoIosArrowForward size="35px" />
          </button>
        </div>
      </>
    );
}
export default SliderPhotoSwiperButtons