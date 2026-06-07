import { Link, useNavigate } from "react-router-dom"

const Nav = () => {

    const navigate = useNavigate()

    const handleLogout = () => {
        // remove auth data (if you use token later)
        localStorage.removeItem("token")
        localStorage.removeItem("user")

        // redirect to login or home
        navigate("/")
    }

    return (
        <nav className="w-full p-3 bg-white">
            <ul className="w-full flex flex-row cursor-pointer justify-between">

                <h2 className="text-xl font-bold">DABEMS</h2>

                <Link to="/customers">Customer</Link>
                <Link to="/products">Products</Link>
                <Link to="/suppliers">Suppliers</Link>
                <Link to="/sales">SalesOrder</Link>
                <Link to="/report">Report</Link>

                <li>
                    <button
                        onClick={handleLogout}
                        className="p-1.5 text-sm rounded-sm font-bold cursor-pointer hover:bg-red-700 bg-red-800 text-white"
                    >
                        Logout
                    </button>
                </li>

            </ul>
        </nav>
    )
}

export default Nav