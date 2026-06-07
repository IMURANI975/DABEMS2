import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const UpdateSale = () => {

    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);

    const [orderDate, setOrderDate] = useState("");
    const [totalAmount, setTotalAmount] = useState("");
    const [status, setStatus] = useState("");
    const [customerID, setCustomerID] = useState("");
    const [productID, setProductID] = useState("");
    const [quantity, setQuantity] = useState("");

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetchSale();
        fetchCustomers();
        fetchProducts();
    }, []);

    const fetchSale = async () => {
        try {

            const res = await axios.get(
                `http://localhost:2000/api/dabems/saleorder/${id}`
            );

            const sale = res.data.sale || res.data;

            setOrderDate(
                sale.orderDate
                    ? new Date(sale.orderDate).toISOString().split("T")[0]
                    : ""
            );

            setTotalAmount(sale.totalAmount);
            setStatus(sale.status);
            setCustomerID(
                sale.customerID?._id || sale.customerID
            );
            setProductID(
                sale.productID?._id || sale.productID
            );
            setQuantity(sale.quantity);

        } catch (error) {
            console.log(error);
        }
    };

    const fetchCustomers = async () => {
        try {
            const res = await axios.get(
                "http://localhost:2000/api/dabems/customer"
            );
            setCustomers(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchProducts = async () => {
        try {
            const res = await axios.get(
                "http://localhost:2000/api/dabems/product"
            );
            setProducts(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {

            const data = {
                orderDate,
                totalAmount,
                status,
                customerID,
                productID,
                quantity
            };

            await axios.patch(
                `http://localhost:2000/api/dabems/saleorder/${id}`,
                data
            );

            alert("Sale updated successfully");

            navigate("/sales");

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <main className="w-full mt-3">

            <h2 className="text-center text-lg">
                Update Sales Order
            </h2>

            <div className="w-full mt-3 flex flex-row justify-center">

                <form
                    className="p-4 bg-white"
                    onSubmit={handleUpdate}
                >

                    <div>
                        <input
                            type="date"
                            value={orderDate}
                            onChange={(e) =>
                                setOrderDate(e.target.value)
                            }
                            className="input"
                        />
                    </div>

                    <div>
                        <input
                            type="number"
                            value={totalAmount}
                            onChange={(e) =>
                                setTotalAmount(e.target.value)
                            }
                            placeholder="Total Amount"
                            className="input"
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            value={status}
                            onChange={(e) =>
                                setStatus(e.target.value)
                            }
                            placeholder="Status"
                            className="input"
                        />
                    </div>

                    <div>
                        <select
                            value={customerID}
                            onChange={(e) =>
                                setCustomerID(e.target.value)
                            }
                            className="input w-full cursor-pointer"
                        >
                            <option value="">
                                Select Customer
                            </option>

                            {customers.map((c) => (
                                <option
                                    key={c._id}
                                    value={c._id}
                                >
                                    {c.firstName} {c.lastName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <select
                            value={productID}
                            onChange={(e) =>
                                setProductID(e.target.value)
                            }
                            className="input w-full cursor-pointer"
                        >
                            <option value="">
                                Select Product
                            </option>

                            {products.map((p) => (
                                <option
                                    key={p._id}
                                    value={p._id}
                                >
                                    {p.productName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) =>
                                setQuantity(e.target.value)
                            }
                            placeholder="Quantity"
                            className="input"
                        />
                    </div>

                    <div>
                        <button
                            className="bg-blue-800 w-full mt-3 btn hover:bg-blue-700"
                            type="submit"
                        >
                            Update Sale
                        </button>
                    </div>

                </form>

            </div>

        </main>
    );
};

export default UpdateSale;