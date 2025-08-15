import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import store from "./src/component/store";
import Coincreate from "./src/component/Cards";
import Coin from "./src/component/coins";

function App()
{
    return(
        <Provider store={store}>
            <h1 className="header">Find your Crypto</h1>
            <Coin></Coin>
            <Coincreate></Coincreate>
        </Provider>
    )
}

ReactDOM.createRoot(document.getElementById("coin")).render(<App></App>)