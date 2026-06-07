import {useEffect , useState} from "react"
import axios from "axios"

const Products = ()=>{

 const [products , setProducts] = useState([])
 const [productName , setProductName] = useState("")
 const [category , setCategory] = useState("")
 const [unitPrice , setUnitPrice] = useState("")
 const [stockQuantity , setStockQuantity] = useState("")
 const [suppliers, setSuppliers] = useState([])
 const [supplierID , setSupplierID] = useState("")
 useEffect(()=>{
    fetchProducts();
    fetchSuppliers();
 },[])
 const fetchProducts = async()=>{

    try {
        const res = await axios.get("http://localhost:2000/api/dabems/product");
        setProducts(res.data)
    } catch (error) {
        console.log(error)
    }
 }

 const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const data = {productName , category , unitPrice , stockQuantity , supplierID}
      const res = await axios.post("http://localhost:2000/api/dabems/product",data)
      fetchProducts()
    }catch(error){
        console.log(error)
    }
 }

 
    const fetchSuppliers = async () => {
        try {
            const res = await axios.get("http://localhost:2000/api/dabems/supplier")
            setSuppliers(res.data)
            console.log(res.data)
        } catch (error) {
            console.log(error)
        }
    }

  return(
     <main className="w-full">
        <h1 className="text-xl p-3">Products</h1>

        <div className="flex p-3 flex-row justify-center gap-10">
            <div>
                 <table className="w-full bg-white p-3 rounded-lg">
                     <thead>
                        <tr>
                            <th className="p-3">ProductName</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">UnitPrice</th>
                            <th className="p-3">StockQuantity</th>
                            <th className="p-3">SupplierID</th>
                        </tr>
                     </thead>
                     <tbody className="text-sm">
                        {products.map((p)=>(
                            <tr key={p._id}>
                            <td className="p-3">{p.productName}</td>
                            <td className="p-3">{p.category}</td>
                            <td className="p-3">{p.unitPrice}</td>
                            <td className="p-3">{p.supplierID}</td>
                        </tr>
                        ))}
                     </tbody>
                 </table>
            </div>
            <div>
                <form onSubmit={handleSubmit} className="p-4 bg-white">
                    <h3 className="text-lg p-2">Register Product</h3>
                    <div>
                        <input type="text"
                            placeholder="ProductName"
                            className="bg-gray-50 p-2"
                            onChange={(e)=>setProductName(e.target.value)}
                            value={productName}
                        />
                    </div> 
                     <div>
                        <input type="text"
                            placeholder="Category"
                            className="input"
                            onChange={(e)=>setCategory(e.target.value)}
                            value={category}
                            
                        />
                    </div> 
                     <div>
                        <input type="number"
                            placeholder="UnitPrice"
                            className="input"
                            onChange={(e)=>setUnitPrice(e.target.value)}
                            value={unitPrice}
                            
                        />
                    </div> 
                     <div>
                        <input type="number"
                            placeholder="StockQuantity"
                            className="input"
                            onChange={(e)=>setStockQuantity(e.target.value)}
                            value={stockQuantity}
                            
                        />
                    </div> 
                     <div>
                        <select onChange={(e)=>setSupplierID(e.target.value)} className="input w-full" name="" id="">
                            <option value="">Select Supplier</option>
                             {suppliers.map((s)=>(
                                <option key={s._id} value={s._id}>{s.supplierName}</option>
                             ))}
                        </select>
                    </div>
                    <div className="mt-3 flex flex-row justify-center w-full">
                        <button type="submit" className="btn w-full hover:bg-blue-500 bg-blue-600 p-3">Register</button>
                    </div>
                </form>
            </div>
        </div>
     </main>
  )
}
export default Products