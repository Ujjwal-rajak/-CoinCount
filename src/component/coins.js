import { useState } from "react";
import { FetchCoin } from "./Slicer";
import { useDispatch } from "react-redux";
function Coin()
{
    const dispatch=useDispatch();
    const [number,setnumber]=useState("");
    function handleclick()
    {
        dispatch(FetchCoin(number));
        setnumber("");
    }
    return(
        <div className="button">
            <input type="number" value={number} onChange={(e)=>setnumber(Number(e.target.value))}></input>
            <button onClick={handleclick}>Submit</button>
        </div>
            
    )
}
export default Coin;