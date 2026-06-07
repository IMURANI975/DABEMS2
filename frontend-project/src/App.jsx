import Nav from "./Components/Nav.jsx";
import Footer from "./Components/Footer.jsx";
import Products from "./Pages/Products.jsx";
import Suppliers from "./Pages/Suppliers.jsx";
import Customers from "./Pages/Customers.jsx";
import SalesOrders from "./Pages/SalesOrders.jsx";
import UpdateSale from "./Pages/update/Update.jsx";
import Report from "./Pages/Reports.jsx";
import Login from "./Pages/Login.jsx";
import ProtectedRoute from "./Routes/ProtectedRoute.jsx";

import { Routes, Route, useLocation } from "react-router-dom";

const App = () => {
    const location = useLocation();

    const isLoginPage = location.pathname === "/";
    const isAuthenticated = localStorage.getItem("token");

    return (
        <main>
            {!isLoginPage && isAuthenticated && <Nav />}

            <Routes>
                <Route path="/" element={<Login />} />

                <Route
                    path="/products"
                    element={
                        <ProtectedRoute>
                            <Products />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/suppliers"
                    element={
                        <ProtectedRoute>
                            <Suppliers />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/customers"
                    element={
                        <ProtectedRoute>
                            <Customers />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/sales"
                    element={
                        <ProtectedRoute>
                            <SalesOrders />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/update/:id"
                    element={
                        <ProtectedRoute>
                            <UpdateSale />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/report"
                    element={
                        <ProtectedRoute>
                            <Report />
                        </ProtectedRoute>
                    }
                />
            </Routes>

            {!isLoginPage && isAuthenticated && <Footer />}
        </main>
    );
};

export default App;