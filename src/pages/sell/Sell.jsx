import { FaArrowDownLong } from "react-icons/fa6";
import Header from "../../components/header/Header";
import imageRightSection from "../../assets/images/ZI11OAT.png";
import imageLeftSection from "../../assets/images/ZI11OES.png";
import Aos from "aos";
import "aos/dist/aos.css"
import { useEffect } from "react";
import { Link } from "react-scroll";
import firstImg from "../../assets/images/CashOfferMobile-1.webp"
import secondImg from "../../assets/images/ZI11XP4.png"
import thirdImg from "../../assets/images/ZI11XQE.png"
import OptionSellCard from "../../components/optionSellCard/OptionSellCard";
import SellImg from "../../assets/images/sell.png"
import Footer from "../../components/footer/Footer";
function Sell() {

  useEffect(() => {
    Aos.init({
        duration: 1500,
        once: true
    })
  } , [])
  const optionsProps = [
    {
      id: 1,
      img: firstImg,
      title: "Get a cash offer",
      text1:
        "Get an all cash offer in select markets when you sell directly to our trusted partner, Opendoor.",
      text2:
        "Sell your home as-is and avoid the hassle of showings and repairs.",
      text3: "Sell your home on your timeline and choose your closing day.",
      "data-aos": "fade-right",
    },
    {
      id: 2,
      img: secondImg,
      title: "Find your own agent",
      text1:
        "Explore agents by local market expertise, specialties and verified reviews to find the perfect match.",
      text2:
        "Already have an agent? See how Zillow can help you get in front of the most buyers to maximize your sale.",
      text3:
        "Explore agents by local market expertise, specialties and verified reviews to find the perfect match.",
      "data-aos": "fade-left",
    },
    {
      id: 3,
      img: thirdImg,
      title: "Sell your home yourself",
      text1:
        "Reach more potential buyers with a For Sale By Owner listing.",
      text2: "Manage everything, from home prep to negotiations.",
      text3: "Keep 100% of the proceeds.",
      "data-aos": "fade-right",
    },
  ];
  return (
    <>
      <Header />
      {/* section 1 */}
      <div className="max-w-[1200px] m-auto flex px-10 items-center flex-wrap-reverse pb-8 gap-4">
        {/* left section */}
        <div
          data-aos="fade-right"
          className="w-full xl:w-[39%] lg:w-[39%] md:w-[39%] sm:w-full h-full flex flex-col gap-3 items-start justify-center"
        >
          <h1 className="font-black text-4xl xl:text-5xl lg:text-4xl md:text-3xl sm:text-3xl">
            Sell your home with confidence
          </h1>
          <p>
            We give you multiple options to sell your home with the flexibility
            to choose what works best for your unique situation, timeline and
            goals.
          </p>
          <Link
            to="section2"
            smooth={true}
            duration={1000}
            className="flex border hover:rotate-z-10 transition-all duration-150 p-4 gap-2 items-center text-white bg-blue-700 cursor-pointer rounded-xl"
          >
            <FaArrowDownLong />
            Explore your options
          </Link>
        </div>
        {/* right section */}
        <div
          data-aos="fade-left"
          className="w-full xl:w-[59%] lg:w-[59%] md:w-[55%] sm:w-[55%%] h-full flex items-center justify-center"
        >
          <img src={SellImg} />
        </div>
      </div>
      {/* section 2 */}
      <div
        id="section2"
        className="w-full flex flex-col items-center justify-center gap-8 py-4 px-8 bg-[#156F65]"
      >
        <h1
          data-aos="zoom-in"
          className="text-4xl h-[10%] font-black text-[27px] text-white xl:text-4xl lg:text-3xl md:text-2 sm:text-2xl"
        >
          Sell with a{" "}
          <span className="text-[#9FF17B]">Zillow partner agent</span>
        </h1>
        <div className="flex w-full h-[70%] gap-8 items-center justify-center max-w-[1200px] flex-wrap">
          {/* left section */}
          <div
            data-aos="fade-right"
            className="w-[90%] xl:w-110 lg:w-110 md:w-84 sm:w-68 text-center rounded-xl bg-white flex h-90 flex-col items-center gap-2 justify-center px-8"
          >
            <img src={imageLeftSection} className="w-50" />
            <h1 className="font-bold text-xl">Sell for more with Showcase</h1>
            <p className="text-[15px]">
              Select partner agents offer Showcase — a premium listing
              experience with 3D tours and interactive floor plans — at no extra
              cost. Showcase listings sell for $7K more on average.1
            </p>
          </div>
          {/* right section */}
          <div
            data-aos="fade-left"
            className="w-[90%] xl:w-110 lg:w-110 md:w-84 sm:w-68 text-center rounded-xl bg-white h-90 flex flex-col items-center gap-2 justify-center px-8"
          >
            <img src={imageRightSection} className="w-50" />
            <h1 className="font-bold text-xl">
              Maximize your home’s visibility
            </h1>
            <p className="text-[15px]">
              Zillow helps you sell your home with partner agents to reach the
              largest audience of buyers through public listings.
            </p>
          </div>
        </div>
        <p className="w-[70%] h-[10%] text-center text-white">
          Answer a few questions to connect with a Zillow partner agent who
          offers Showcase or explore other selling options — all in 3 minutes
          with no commitment.
        </p>
      </div>
      {/* section 3 */}
      <div className="max-w-[1200px] m-auto h-full items-center flex flex-col gap-12 pt-12 pb-8 px-8">
        <div className="text-center flex flex-col gap-7">
          <h1 className="font-extrabold xl:text-4xl lg:text-4xl md:text-4xl sm:text-3xl text-2xl">
            Explore more selling options
          </h1>
          <p>Sell your home your way. Choose the path that fits your needs.</p>
        </div>
        {/* 3 options card */}
        {optionsProps.map((option) => (
          <OptionSellCard key={option.id} {...option} />
        ))}
      </div>
      <Footer />
    </>
  );
}
export default Sell;