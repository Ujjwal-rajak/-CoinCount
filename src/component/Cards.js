import { useDispatch ,useSelector} from "react-redux";
import { useEffect } from "react";
import coinslicer from "./Slicer";
import { FetchCoin } from "./Slicer";


function Coincreate()
{
    const dispatch=useDispatch();
    const {data,loading,error}=useSelector((state)=>(state.slice1));

    useEffect(()=>{
        dispatch(FetchCoin(20));
    },[])

    if(loading)
    {
        return <h1>Data is loading</h1>;
    }
    if(error)
    {
        return <h1>error has ocured</h1>;
    }

    return(
        <div id="cards">
            {data.map((value)=>(
                    <div key={value.id} className="coin">
                        <img src={value.image} alt={value.name} className="imageStyle" style={{height:"30px",width:"30px"}}></img>
                        <h3 className="titlestyle">{value.name}</h3>
                        <p className="infostyle">Price: ${value.current_price}</p>
                        <p className="infostyle">Market Cap Rank :{value.market_cap_rank}</p>
                    </div>
            ))}
        </div> 
    )
}

export default Coincreate;

