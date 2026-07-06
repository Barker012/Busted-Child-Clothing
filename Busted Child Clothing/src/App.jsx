import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import NewArrivals from "./pages/NewArrivals/NewArrivals";
import Kids from "./pages/Kids/Kids";
import Accessories from "./pages/Accessories/Accessories";
import Sale from "./pages/Sale/Sale";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import Account from "./pages/Account/Account";
import Contact from "./pages/Contact/Contact";

function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>

                <Route path="/" element={<Home />} />

                <Route path="/shop" element={<Shop />} />

                <Route path="/new-arrivals" element={<NewArrivals />} />

                <Route path="/kids" element={<Kids />} />

                <Route path="/accessories" element={<Accessories />} />

                <Route path="/sale" element={<Sale />} />

                <Route path="/cart" element={<Cart />} />

                <Route path="/checkout" element={<Checkout />} />

                <Route path="/account" element={<Account />} />

                <Route path="/contact" element={<Contact />} />

            </Route>
        </Routes>
    );
}

export default App;