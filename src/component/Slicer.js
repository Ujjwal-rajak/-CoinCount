import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";


// {type: 'coin/fetch/pending' , payload: undefined}
// {type: 'Coin/fetch/fullfiled' , payload:data}
// {type: 'Coin/fetch/rejected, payload: "error_message"}


const FetchCoin=createAsyncThunk(
    'coin/fetch',
    async (args,api)=>{
        try{
            const response=await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${args}`);
            const data=await response.json();
            return data;
        }
        catch(error)
        {
            return rejectWithValue(error.message);
        }
    }
)

const coinslicer=createSlice({
    name:"slice1",
    initialState:{data:[],loading:false,error:null},
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(FetchCoin.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(FetchCoin.fulfilled,(state,action)=>{
            state.loading=false;
            state.data=action.payload;
        })
        .addCase(FetchCoin.rejected,(state,action)=>{
            state.error=action.payload;
            state.loading=false;
        })
    }
})

export default coinslicer.reducer;
export {FetchCoin};