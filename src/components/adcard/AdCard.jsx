import { Link } from "react-router-dom";

function AdCard(props){
    return (
      <>
        <div
          className={`shadow rounded-lg flex flex-col overflow-hidden h-88 ${props.className}`}
        >
          <div className="h-[60%] w-full">
            <img
              className="h-full w-full object-cover"
              src={props.TitleImage}
            />
          </div>
          <div className="h-[40%] px-3 flex flex-col gap-2 pt-1">
            <h1 className="text-xl font-black">{props.price}</h1>
            <div className="flex gap-2 h-4 items-center">
              <p>
                <b>{props.beds}</b> bds
              </p>
              <p>
                <b>{props.baths}</b> ba
              </p>
              <p>
                <b>{props.sqft}</b> sqft
              </p>
            </div>
            <p
              className={`text-[12px] lg:text-[13px] xl:text-[14px] md:text-[14px]`}
            >
              {props.address}
            </p>
            <Link to={`/ad/${props.id}`}>
              <button className="border w-full border-blue-800 text-blue-800 rounded-lg p-1 cursor-pointer transition duration-150 hover:bg-blue-800 hover:text-white">
                More Info
              </button>
            </Link>
          </div>
        </div>
      </>
    );
}
export default AdCard