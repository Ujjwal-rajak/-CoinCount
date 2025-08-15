import { configureStore } from "@reduxjs/toolkit";
import coinreducer from "./Slicer";

const store=configureStore({
    reducer:{
        slice1: coinreducer,
    }
})

export default store;