import React, { useEffect, useState } from "react";
import { Bubble } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Tooltip,
  Legend,
  Title,
  LinearScale,
  PointElement
} from "chart.js";
import 'bootstrap/dist/css/bootstrap.min.css';

ChartJS.register(Tooltip, Legend, Title, LinearScale, PointElement);

function TopProduct() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/smartphones")
      .then((res) => res.json())
      .then((data) => {
        const products = data.products.map((product) => ({
          x: product.price, // Price
          y: product.stock, // Stock
          r: Math.max(5, Math.min(product.rating * 3, 20)), // Bubble size
          name: product.title
        }));

        setChartData({
          datasets: [
            {
              label: "Smartphone Inventory",
              data: products,
              backgroundColor: "rgba(54, 162, 235, 0.5)",
              borderColor: "rgba(54, 162, 235, 1)"
            }
          ]
        });
      });
  }, []);

  if (!chartData) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container mt-4 mb-3">
      <div className="card p-3 shadow-sm m-5" style={{width:"81%"}}>
        <h5 className="fw-bold text-center mb-3">Smartphone Stock vs Price</h5>
        <div style={{ height: "500px" }}>
          <Bubble
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                tooltip: {
                  callbacks: {
                    label: function (context) {
                      let p = context.raw;
                      return `${p.name} | Price: $${p.x} | Stock: ${p.y}`;
                    }
                  }
                },
                legend: { display: false }
              },
              scales: {
                x: { title: { display: true, text: "Price ($)" } },
                y: { title: { display: true, text: "Stock Level" } }
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default TopProduct;
