import { useEffect, useState } from "react"
import axios from "axios"

const Customers = () => {


const [customers, setCustomers] = useState([])
const [firstName, setFirstName] = useState("")
const [lastName, setLastName] = useState("")
const [telephone, setTelephone] = useState("")
const [email, setEmail] = useState("")
const [address, setAddress] = useState("")
const [district, setDistrict] = useState("")

useEffect(() => {
    fetchCustomers()
}, [])

const fetchCustomers = async () => {
    try {
        const res = await axios.get("http://localhost:2000/api/dabems/customer")
        setCustomers(res.data)
    } catch (error) {
        console.log(error)
    }
}

const handleSubmit = async (e) => {
    e.preventDefault()

    try {
        const data = {
            firstName,
            lastName,
            telephone,
            email,
            address,
            district
        }

        await axios.post("http://localhost:2000/api/dabems/customer", data)

        fetchCustomers()
    } catch (error) {
        console.log(error)
    }
}

return (
    <main className="w-full">
        <h1 className="text-xl p-3">Customers</h1>

        <div className="flex p-3 flex-row justify-center gap-10">

            <div>
                <table className="w-full bg-white p-3 rounded-lg">
                    <thead>
                        <tr>
                            <th className="p-3">First Name</th>
                            <th className="p-3">Last Name</th>
                            <th className="p-3">Telephone</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Address</th>
                            <th className="p-3">District</th>
                        </tr>
                    </thead>

                    <tbody className="text-sm">
                        {customers.map((c) => (
                            <tr key={c._id}>
                                <td className="p-3">{c.firstName}</td>
                                <td className="p-3">{c.lastName}</td>
                                <td className="p-3">{c.telephone}</td>
                                <td className="p-3">{c.email}</td>
                                <td className="p-3">{c.address}</td>
                                <td className="p-3">{c.district}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div>
                <form onSubmit={handleSubmit} className="p-4 bg-white">
                    <h3 className="text-lg p-2">Register Customer</h3>

                    <div>
                        <input
                            type="text"
                            placeholder="First Name"
                            className="bg-gray-50 p-2"
                            onChange={(e) => setFirstName(e.target.value)}
                            value={firstName}
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="Last Name"
                            className="input"
                            onChange={(e) => setLastName(e.target.value)}
                            value={lastName}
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
                            placeholder="Address"
                            className="input"
                            onChange={(e) => setAddress(e.target.value)}
                            value={address}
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

export default Customers
