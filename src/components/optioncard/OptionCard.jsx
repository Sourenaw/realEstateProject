import { useNavigate } from "react-router-dom";

function OptionCard(props){
  const navigate = useNavigate()
    const navigateHandler = () => {
      navigate(props.navigate)
    };
    return (
      <>
        <div {...props} className="xl:w-[32.4%] lg:w-[32%] md:w-[48.5%] sm:w-full w-full pb-16 h-120 flex flex-col justify-center items-center gap-6 overflow-hidden bg-white rounded-2xl border shadow-xl shadow-gray-300 border-gray-300">
          <img className="w-34" src={props.image} />
          <h1 className="font-black text-2xl">{props.title}</h1>
          <p className="w-[60%] text-center text-[17px]">{props.desc}</p>
          <button onClick={navigateHandler} className="border transition-all duration-300 cursor-pointer hover:text-white hover:bg-blue-700 border-blue-800 rounded-lg p-2 text-blue-700 font-bold">
            {props.button}
          </button>
        </div>
      </>
    );
}
export default OptionCard