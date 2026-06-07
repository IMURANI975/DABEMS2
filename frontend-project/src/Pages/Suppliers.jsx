import { useEffect, useState } from "react"
import axios from "axios"

const Suppliers = () => {

    const [suppliers, setSuppliers] = useState([])
    const [supplierName, setSupplierName] = useState("")
    const [contactPerson, setContactPerson] = useState("")
    const [telephone, setTelephone] = useState("")
    const [email, setEmail] = useState("")
    const [district, setDistrict] = useState("")

    useEffect(() => {
        fetchSuppliers()
    }, [])

    const fetchSuppliers = async () => {
        try {
            const res = await axios.get("http://localhost:2000/api/dabems/supplier")
            setSuppliers(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const data = {
                supplierName,
                contactPerson,
                telephone,
                email,
                district
            }

            await axios.post("http://localhost:2000/api/dabems/supplier", data)

            fetchSuppliers()

            setSupplierName("")
            setContactPerson("")
            setTelephone("")
            setEmail("")
            setDistrict("")
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <main className="w-full">
            <h1 className="text-xl p-3">Suppliers</h1>

            <div className="flex p-3 flex-row justify-center gap-10">
                <div>
                    <table className="w-full bg-white p-3 rounded-lg">
                        <thead>
                            <tr>
                                <th className="p-3">Supplier Name</th>
                                <th className="p-3">Contact Person</th>
                                <th className="p-3">Telephone</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">District</th>
                            </tr>
                        </thead>

                        <tbody className="text-sm">
                            {suppliers.map((s) => (
                                <tr key={s._id}>
                                    <td className="p-3">{s.supplierName}</td>
                                    <td className="p-3">{s.contactPerson}</td>
                                    <td className="p-3">{s.telephone}</td>
                                    <td className="p-3">{s.email}</td>
                                    <td className="p-3">{s.district}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div>
                    <form onSubmit={handleSubmit} className="p-4 bg-white">
                        <h3 className="text-lg p-2">Register Supplier</h3>

                        <div>
                            <input
                                type="text"
                                placeholder="Supplier Name"
                                className="bg-gray-50 p-2"
                                onChange={(e) => setSupplierName(e.target.value)}
                                value={supplierName}
                            />
                        </div>

                        <div>
                            <input
                                type="text"
                                placeholder="Contact Person"
                                className="input"
                                onChange={(e) => setContactPerson(e.target.value)}
                                value={contactPerson}
                            />
                        </div>

                        <div>
                            <input
                                type="text"
                                placeholder="Telephone"
                                className="input"
                                onChange={(e) => setTelephone(e.target.value)}
                                value={telephone}
                            />
                        </div>

                        <div>
                            <input
                                type="email"
                                placeholder="Email"
                                className="input"
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                            />
                        </div>

                        <div>
                            <input
                                type="text"
                                placeholder="District"
                                className="input"
                                onChange={(e) => setDistrict(e.target.value)}
                                value={district}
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

export default Suppliers