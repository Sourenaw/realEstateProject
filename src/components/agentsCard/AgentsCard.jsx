import { useState } from "react";
import { FaRegCopy } from "react-icons/fa";
import { GiCheckMark } from "react-icons/gi";
import { LuListCheck } from "react-icons/lu";

function AgentsCard(props){
    const [showBox , setShowBox] = useState(false)
    const [isCopy , setIsCopy] = useState(false)
    const showNumberHandler = () => {
        {showBox ? setShowBox(false) : setShowBox(true)}
    }
    const copyHandler = () => {
        navigator.clipboard.writeText(props.phoneNumber)
        .then(setIsCopy(true))
    }
    return (
      <>
        <div className="w-full md:w-[45%] lg:w-[48%] duration-100 shadow shadow-gray-300 flex items-center gap-6 py-4 hover:shadow-xl hover:bg-[#F2FAFF] flex-wrap justify-center ">
          <div className="w-40 flex">
            <img
              className="h-full w-full object-cover rounded-full"
              src={props.profile}
            />
          </div>
          <div className="flex w-65 flex-col gap-1">
            <p className="text-[#8A5700] bg-[#FEF8E1] w-12 text-center">TEAM</p>
            <h3 className="font-bold text-xl">{props.name}</h3>
            <p>
              <b>{props.salesLast12Mounths} </b>team sales last 12 months
            </p>
            <p>
              <b>{props.totalSales} </b>total team sales in Chicago
            </p>
            {showBox ? (
              <p className="flex items-center">
                Phone number :
                <span onClick={copyHandler} className="cursor-pointer border rounded-lg flex items-center gap-1 bg-blue-800 text-white py-1">
                  {props.phoneNumber}
                  {isCopy ? (
                    <GiCheckMark />
                  ) : (
                    <FaRegCopy
                      onClick={copyHandler}
                      className="cursor-pointer"
                    />
                  )}
                </span>
              </p>
            ) : (
              <button
                onClick={showNumberHandler}
                className="underline cursor-pointer hover:text-blue-800"
              >
                Click to get phone number
              </button>
            )}
          </div>
        </div>
      </>
    );
}
export default AgentsCard