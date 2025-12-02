import { IoCheckmarkDone } from "react-icons/io5";

function OptionSellCard(props){
    return (
      <div {...props} className="w-full bg-[#011568] rounded-3xl overflow-hidden flex items-center flex-wrap pt-3 sm:pt-0 md:pt-0 lg:pt-0 xl:pt-0">
        {/* left */}
        <div className="flex flex-col gap-8 sm:gap-1 md:gap-3 w-full text-white text-center px-12 sm:w-[60%] mb-2">
          <h1 className="text-[23px] font-black text-[#33CCE6] sm:text-xl md:text-2xl lg:text-3xl">{props.title}</h1>
          <p className="flex items-start gap-1 text-left text-sm sm:text-[12px] md:text-[14px] lg:text-lg ">
            <IoCheckmarkDone size="25px" />
            {props.text1}
          </p>
          <p className="flex items-start gap-1 text-left text-sm sm:text-[12px] md:text-[14px] lg:text-lg">
            <IoCheckmarkDone size="25px" />
            {props.text2}
          </p>
          <p className="flex items-start gap-1 text-left text-sm sm:text-[12px] md:text-[14px] lg:text-lg">
            <IoCheckmarkDone size="25px" />
            {props.text3}
          </p>
        </div>
        {/* right */}
        <div className="w-full sm:w-[40%]">
          <img className="w-full h-full" src={props.img} />
        </div>
      </div>
    );
}
export default OptionSellCard