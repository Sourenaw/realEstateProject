import { useEffect, useState } from "react";
import Header from "../../components/header/Header";
import axios from "axios";
import AdCard from "../../components/adcard/AdCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import SwiperButtons from "../../components/swiperbuttons/SwiperButtons";
import buyImage from "../../assets/images/homepage-spot-agent-lg.webp"
import sellImage from "../../assets/images/homepage-spot-sell-lg.webp"
import realStateImage from '../../assets/images/homepage-spot-rent-lg.webp'
import OptionCard from "../../components/optioncard/OptionCard";
import Aos from "aos";
import "aos/dist/aos.css"
import Footer from "../../components/footer/Footer"

function Home() {
    const [adItems , setAdItems] = useState([]);
    useEffect(() => {
        axios
          .get("http://localhost:3000/houses?_page=1&_limit=10")
          .then((resp) => setAdItems(resp.data))
          .catch((err) => console.log(err));
        Aos.init({
            duration: 1500,
            once: true
        })
    } , [])
  return (
    <>
      <Header />
      {/* section 1 */}
      <div
        style={{ backgroundImage: "url(image2-xl@2x.webp) " }}
        className="h-100 bg-cover bg-right w-full flex items-center justify-center lg:justify-start lg:px-24 xl:justify-start xl:px-24"
      >
        <h1 className="font-bold text-center text-white w-[65%] text-5xl sm:text-5xl sm:w-[60%] md:text-5xl md:w-[50%] lg:text-6xl lg:w-[60%] xl:text-7xl">
          Rentals. Homes. Agents. Loans.
        </h1>
      </div>
      {/* top ten houses  , section 2*/}
      <div className="max-w-[1200px] m-auto py-8 px-10">
        <h1 className="text-2xl pb-4">
          Top <b className="text-blue-700">10</b> Houses in{" "}
          <b className="text-blue-700">Zillow</b>
        </h1>
        <Swiper
          spaceBetween={20}
          autoplay={{
            delay: 2500,
          }}
          modules={[Autoplay]}
          breakpoints={{
            1200: {
              slidesPerView: 3,
            },
            950: {
              slidesPerView: 2,
            },
            750: {
              slidesPerView: 2,
            },
            550: {
              slidesPerView: 1,
            },
          }}
        >
          <div className="flex justify-end mt-7">
            <SwiperButtons />
          </div>
          <div>
            {adItems.map((adItem) => (
              <SwiperSlide>
                <AdCard key={adItem.id} {...adItem} />
              </SwiperSlide>
            ))}
          </div>
        </Swiper>
      </div>
      {/* section 3 */}
      <div className="bg-gray-100 p-12 h-full w-full">
        <div className="max-w-[1200px] m-auto h-full w-full flex justify-start gap-4 flex-wrap">
          <OptionCard
            data-aos="fade-right"
            image={buyImage}
            navigate="/buy"
            title="Buy a home"
            desc="Our agents can provide you with cost details so you can avoid surprise costs."
            button="Find a home"
          />
          <OptionCard
            data-aos="fade-down"
            image={sellImage}
            navigate="/sell"
            title="Sell a home"
            desc="No matter what path you take to sell your home, we can help you navigate a successful sale."
            button="See your options"
          />
          <OptionCard
            data-aos="fade-left"
            image={realStateImage}
            navigate="/agent"
            title="Find an agent"
            desc="Make your shopping experience safe and better by finding our best agents."
            button="See best agents"
          />
        </div>
      </div>
      <Footer />
    </>
  );
}
export default Home;
