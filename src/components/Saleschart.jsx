import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register necessary chart components
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend, Title);

function SalesChart() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products/category/smartphones');
        const data = await res.json();

        // Months
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

        // Generate mock monthly sales from product data
        const monthlySales = months.map(() => {
          return data.products.reduce((total, product) => {
            const quantity = Math.floor(Math.random() * 10) + 1; // Random qty sold
            return total + product.price * quantity;
          }, 0);
        });

        setChartData({
          labels: months,
          datasets: [
            {
              label: 'Sales ($)',
              data: monthlySales,
              backgroundColor: 'rgba(54, 162, 235, 0.5)',
              borderColor: 'rgba(54, 162, 235, 1)',
              borderWidth: 2,
              borderRadius: 10,
              borderSkipped: false,
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching sales data:", error);
      }
    };

    fetchSalesData();
  }, []);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  if (!chartData) {
    return <div className="text-center mt-4">Loading Sales Chart...</div>;
  }

  return (
    <div className="card p-3 mt-4 m-5" style={{ width: "80%" }}>
      <h5 className="fw-bold text-center fs-5">Sales Over Time</h5>
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default SalesChart;
