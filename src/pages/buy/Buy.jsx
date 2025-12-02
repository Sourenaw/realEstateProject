import { useEffect, useState } from "react";
import Header from "../../components/header/Header";
import axios from "axios";
import AdCard from "../../components/adcard/AdCard";
import { IoSearch } from "react-icons/io5";
import ReactPaginate from "react-paginate";
import Footer from "../../components/footer/Footer";

function Buy() {
  const [adItems , setAdItems] = useState([]);
  const [selectedBTN , setSelectedBTN] = useState(1);
  const [inputValue , setInputValue] = useState('')
  useEffect(() => {
    axios
      .get(`http://localhost:3000/houses?_page=${selectedBTN}&_per_page=9`)
      .then((resp) => setAdItems(resp.data.data))
      .catch((err) => console.log(err));
  } , [selectedBTN])  
  const paginateHandler = (e) => {
    setSelectedBTN(e.selected + 1)
  }
  const searchHandler = () => {
    axios.get("http://localhost:3000/houses")
    .then(resp => {
      const filtered = resp.data.filter((item) =>
        item.address.toLowerCase().includes(inputValue.toLowerCase())
      );
      setAdItems(filtered);
    })
    .catch(err => console.log(err))
    setInputValue("");
  }
  return (
    <>
      <Header />
      <div className="max-w-[1200px] m-auto pt-4 pb-8 px-10 flex flex-wrap gap-4">
        <div className="w-full h-12 relative">
          <input
            type="text"
            className="border rounded-full w-full h-full px-6 py-4 text-[17px] hover:border-blue-600"
            placeholder="Search on Zillow"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button onClick={searchHandler} className="absolute top-3 right-6 cursor-pointer hover:animate-spin">
            <IoSearch size="25px" />
          </button>
        </div>
        <div className="w-full flex flex-wrap gap-3">
          {adItems.map((adItem) => (
            <AdCard
              key={adItem.id}
              {...adItem}
              className="w-full xl:w-[32.5%] lg:w-[32.4%] md:w-[48.5%] sm:w-full"
            />
          ))}
        </div>
        <ReactPaginate 
        pageCount={4} 
        className="flex gap-1 rounded-md m-auto mt-2"
        nextClassName="border bg-blue-600 border-0 text-white p-1 px-3 cursor-pointer" 
        previousClassName="border bg-blue-600 border-0 text-white p-1 px-3 cursor-pointer"
        pageClassName="border py-1 px-3 cursor-pointer"
        previousLabel="Prev"
        onPageChange={paginateHandler}
        activeClassName="border-2 border-blue-600 text-blue-600"
        />
      </div>
      <Footer />
    </>
  );
}
export default Buy;
