import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"

const SalesOrders = () => {


const [salesOrders, setSalesOrders] = useState([])
const [orderDate, setOrderDate] = useState("")
const [totalAmount, setTotalAmount] = useState("")
const [status, setStatus] = useState("")
const [customerID, setCustomerID] = useState("")
const [productID, setProductID] = useState("")
const [quantity, setQuantity] = useState("")
const [customer , setCustomer] = useState([])
const [product, setProduct] = useState([])
useEffect(() => {
    fetchSalesOrders();
    fetchCustomers();
    fetchProducts();
}, [])

 const fetchProducts = async()=>{

    try {
        const res = await axios.get("http://localhost:2000/api/dabems/product");
        setProduct(res.data)
    } catch (error) {
        console.log(error)
    }
 }

const fetchCustomers = async () => {
    try {
        const res = await axios.get("http://localhost:2000/api/dabems/customer")
        setCustomer(res.data)
        console.log(res.data)
    } catch (error) {
        console.log(error)
    }
}

const fetchSalesOrders = async () => {
    try {
        const res = await axios.get("http://localhost:2000/api/dabems/saleorder")
        setSalesOrders(res.data)
    } catch (error) {
        console.log(error)
    }
}

const handleSubmit = async (e) => {
    e.preventDefault()

    try {
        const data = {
            orderDate,
            totalAmount,
            status,
            customerID,
            productID,
            quantity
        }

        await axios.post("http://localhost:2000/api/dabems/saleorder", data)

        fetchSalesOrders()
    } catch (error) {
        console.log(error)
    }
}

const handleDelete = async(id)=>{
    try{
      const res = await axios.delete(`http://localhost:2000/api/dabems/saleorder/${id}`)
      fetchSalesOrders()
    }catch(error){
        console.log(error)
    }
}

return (
    <main className="w-full">
        <h1 className="text-xl p-3">Sales Orders</h1>

        <div className="flex p-3 flex-row justify-center gap-10">

            <div>
                <table className="w-full bg-white p-3 rounded-lg">
                    <thead>
                        <tr>
                            <th className="p-3">Order Date</th>
                            <th className="p-3">Total Amount</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Customer ID</th>
                            <th className="p-3">Product ID</th>
                            <th className="p-3">Quantity</th>
                            <th className="p-3">Action</th>
                        </tr>
                    </thead>

                    <tbody className="text-sm">
                        {salesOrders.map((s) => (
                            <tr key={s._id}>
                                <td className="p-3">{s.orderDate}</td>
                                <td className="p-3">{s.totalAmount}</td>
                                <td className="p-3">{s.status}</td>
                                <td className="p-3">{s.customerID}</td>
                                <td className="p-3">{s.productID}</td>
                                <td className="p-3">{s.quantity}</td>
                                <td className="p-3 w-full flex flex-row justify-between">
                                    <Link to={`/update/`+s._id}  className="btn bg-green-800 hover:bg-green-700">edit</Link>
                                    <button onClick={()=>handleDelete(s._id)}className="btn bg-red-800 ml-2  hover:bg-red-700">delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div>
                <form onSubmit={handleSubmit} className="p-4 bg-white">
                    <h3 className="text-lg p-2">Register Sales Order</h3>

                    <div>
                        <input
                            type="date"
                            placeholder="Order Date"
                            className="bg-gray-50 p-2"
                            onChange={(e) => setOrderDate(e.target.value)}
                            value={orderDate}
                        />
                    </div>

                    <div>
                        <input
                            type="number"
                            placeholder="Total Amount"
                            className="input"
                            onChange={(e) => setTotalAmount(e.target.value)}
                            value={totalAmount}
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="Status"
                            className="input"
                            onChange={(e) => setStatus(e.target.value)}
                            value={status}
                        />
                    </div>

                    <div>
                       <select onChange={(e)=>setCustomerID(e.target.value)} className="input w-full cursor-pointer" name="" id="">
                        <option value="">select customer</option>
                        {customer.map((c)=>(
                            <option key={c._id} value={c._id}>{c.firstName}, {c.lastName}</option>
                        ))}
                       </select>
                    </div>

                       <div>
                       <select onChange={(e)=>setProductID(e.target.value)} className="input w-full cursor-pointer" name="" id="">
                        <option value="">select product</option>
                        {product.map((p)=>(
                            <option key={p._id} value={p._id}>{p.productName}</option>
                        ))}
                       </select>
                    </div>

                    <div>
                        <input
                            type="number"
                            placeholder="Quantity"
                            className="input"
                            onChange={(e) => setQuantity(e.target.value)}
                            value={quantity}
                        />
                    </div>

                    <div className="mt-3 flex flex-row justify-center w-full">
                        <button
                            type="submit"
                            className="btn w-full hover:bg-blue-500 bg-blue-600 p-3"
                        >
                            Register
                        </button>
                    </div>
                </form>
            </div>

        </div>
    </main>
)

}

export default SalesOrders
