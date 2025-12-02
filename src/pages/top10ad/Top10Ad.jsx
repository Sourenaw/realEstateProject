import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Ad from "../../components/ad/Ad"

function Top10Ad(){
    const adId = useParams().numberAd
    const [adItems , setAdItems] = useState([])
    useEffect(() => {
        axios.get(`http://localhost:3000/houses/${adId}`)
        .then(resp => setAdItems(resp.data))
        .catch(err => console.log(err))
    } , [adItems])
    return (
      <Ad {...adItems} />
    );
}
export default Top10Ad