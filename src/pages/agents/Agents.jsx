import Header from "../../components/header/Header";
import bgAgent from "../../assets/images/ZI11E2J.webp"
import { IoSearch } from "react-icons/io5";
import AgentsCard from "../../components/agentsCard/AgentsCard";
import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../../components/footer/Footer";
function Agent() {
  const [agents , setAgents] = useState([])
  const [inputValue , setInputValue] = useState("")
  useEffect(() => {
    axios.get("http://localhost:3000/agents")
    .then(resp => setAgents(resp.data))
    .catch(err => console.log(err))
  } , [])

  const searchHandler = () => {
    axios.get("http://localhost:3000/agents")
    .then(resp => {
      const filtered = resp.data.filter((item) => (
        item.name.toLowerCase().includes(inputValue.toLowerCase())
      ))
      setAgents(filtered)
    })
    .catch(err => console.log(err))
    setInputValue("");
  }
  
  return (
    <>
      <Header />
      <div
        className="h-120 bg-center bg-cover bg-gray-300 bg-blend-multiply"
        style={{ backgroundImage: `url(${bgAgent})` }}
      >
        <div className="max-w-[1200px] m-auto h-full px-10">
          <div className="h-full w-full flex flex-col justify-center gap-12 py-10">
            <h1 className="w-[90%] text-[39px] sm:text-5xl md:text-5xl lg:text-6xl xl:text-6xl font-bold text-white">
              A great agent makes all the difference
            </h1>
            {/* search box */}
            <div className="w-full md:w-2/3 m-auto bg-white rounded-xl flex flex-col gap-4 justify-center h-30 px-4">
              <p className="font-bold text-[16px] h-[15%]">
                Find a real estate agent
              </p>
              <div className="flex w-full h-[50%] border border-gray-400 rounded-lg overflow-hidden">
                <input
                  className=" px-3 bg-white h-full w-full outline-0"
                  placeholder="Enter agent's name"
                  type="text"
                  onChange={(e) => setInputValue(e.target.value)}
                  value={inputValue}
                />
                <button onClick={searchHandler} className="h-full text-gray-500 cursor-pointer flex justify-center items-center px-4 border-l border-gray-400 hover:text-black">
                  <IoSearch size="25px" />
                  Find
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-[1200px] m-auto px-10 py-4">
        <div className="flex flex-col gap-3">
          <h2 className="text-center font-bold text-2xl">
            Real Estate Agents in Chicago, IL
          </h2>
          <p className="text-center m-auto w-4/5">
            With over a million agents from all the top brokerages, a local
            agent knows your market and can guide you through the process from
            start to finish
          </p>
        </div>
        <div className="pt-4 flex justify-center flex-wrap gap-8">
          {agents.map((agent) => (
            <AgentsCard key={agent.id} {...agent} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
export default Agent;
