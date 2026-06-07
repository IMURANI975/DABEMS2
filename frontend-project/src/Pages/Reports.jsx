import { useEffect, useState } from "react"
import axios from "axios"

const Report = () => {
    const [reports, setReports] = useState([])

    useEffect(() => {
        fetchReports()


    }, [])

    const fetchReports = async () => {
        try {
            const res = await axios.get("http://localhost:2000/api/dabems/report")
            setReports(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    const downloadReport = () => {

        const headers = [
            "Order Date",
            "Total Amount",
            "Status",
            "Customer ID",
            "Product ID",
            "Quantity"
        ]

        const rows = reports.map((r) => [
            r.orderDate,
            r.totalAmount,
            r.status,
            r.customerID,
            r.productID,
            r.quantity


        ])

        const csvContent = [
            headers.join(","),
            ...rows.map((row) => row.join(","))
        ].join("\n")

        const blob = new Blob(
            [csvContent],
            { type: "text/csv;charset=utf-8;" }
        )

        const url = window.URL.createObjectURL(blob)

        const link = document.createElement("a")
        link.href = url
        link.setAttribute("download", "monthly-sales-report.csv")

        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)


    }

    return (
        <main className="w-full">

            <h1 className="text-xl p-3">Monthly Sales Report</h1>

            <div className="p-3">
                <button
                    onClick={downloadReport}
                    className="btn bg-green-700 hover:bg-green-600 text-white"
                >
                    Download Report


                </button>
            </div>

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
                                
                            </tr>
                        </thead>

                        <tbody className="text-sm">
                            {reports.map((r) => (
                                <tr key={r._id}>
                                    <td className="p-3">{r.orderDate}</td>
                                    <td className="p-3">{r.totalAmount}</td>
                                    <td className="p-3">{r.status}</td>
                                    <td className="p-3">{r.customerID}</td>
                                    <td className="p-3">{r.productID}</td>
                                    <td className="p-3">{r.quantity}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

            </div>

        </main>
    )
}

export default Report