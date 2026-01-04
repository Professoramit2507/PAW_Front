import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import jsPDF from "jspdf";

const MyBids = () => {
  const { user } = useContext(AuthContext);
  const [bids, setBids] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`https://pawmartserver.vercel.app/bids?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => setBids(data))
        .catch((err) => console.error(err));
    }
  }, [user?.email]);

  const handleDownloadPDF = () => {
    if (!bids.length) {
      alert("No bids available to generate PDF!");
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("🌟 My Bids Report 🌟", 14, 20);
    doc.setFontSize(10);
    doc.text(`User: ${user?.displayName || user?.email}`, 14, 30);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 30, { align: "right" });

    const headers = ["Product Name", "Buyer Name", "Price", "Qty", "Address", "Date", "Phone"];
    const startY = 40;
    const colWidth = [40, 35, 20, 15, 35, 25, 30];

    let x = 14;
    let y = startY;
    doc.setFont(undefined, "bold");
    headers.forEach((header, i) => {
      doc.text(header, x, y);
      x += colWidth[i];
    });

    y += 7;
    doc.setFont(undefined, "normal");
    bids.forEach((bid) => {
      x = 14;
      const row = [
        bid.Product_name,
        bid.Buyer_name,
        `$${bid.Price}`,
        bid.Quantity.toString(),
        bid.Address,
        bid.Date,
        bid.Phone,
      ];
      row.forEach((cell, i) => {
        doc.text(cell.toString(), x, y);
        x += colWidth[i];
      });
      y += 7;
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
    });

    doc.save("My_Bids_Report.pdf");
  };

  return (
    <div className="py-10 bg-gradient-to-b from-purple-50 via-pink-50 to-yellow-50 min-h-screen">
      <h2 className="text-3xl font-extrabold text-center text-purple-700 mb-10 animate-pulse">
        📊 My Bids: <span className="text-pink-600">{bids.length}</span>
      </h2>

      <div className="text-center mb-8">
        <button
          onClick={handleDownloadPDF}
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-8 py-3 rounded-3xl font-bold hover:scale-105 transition transform shadow-lg"
        >
          📄 Download PDF Report
        </button>
      </div>

      <div className="overflow-x-auto w-11/12 mx-auto p-6 bg-white shadow-2xl rounded-3xl border border-pink-200">
        <table className="table-auto w-full border-collapse text-center">
          <thead>
            <tr className="bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200 text-purple-700 uppercase text-sm font-bold">
              <th className="py-3 px-2">Product Name</th>
              <th className="py-3 px-2">Buyer Name</th>
              <th className="py-3 px-2">Price</th>
              <th className="py-3 px-2">Quantity</th>
              <th className="py-3 px-2">Address</th>
              <th className="py-3 px-2">Date</th>
              <th className="py-3 px-2">Phone</th>
            </tr>
          </thead>
          <tbody>
            {bids.map((bid, idx) => (
              <tr
                key={bid._id}
                className={`transition-transform transform hover:scale-105 ${
                  idx % 2 === 0 ? "bg-purple-50" : "bg-pink-50"
                }`}
              >
                <td className="py-2 px-2 font-medium">{bid.Product_name}</td>
                <td className="py-2 px-2">{bid.Buyer_name}</td>
                <td className="py-2 px-2 text-green-600 font-semibold">${bid.Price}</td>
                <td className="py-2 px-2">{bid.Quantity}</td>
                <td className="py-2 px-2">{bid.Address}</td>
                <td className="py-2 px-2">{bid.Date}</td>
                <td className="py-2 px-2">{bid.Phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;

