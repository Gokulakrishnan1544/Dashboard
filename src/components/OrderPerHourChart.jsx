import  { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Title
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register chart components
ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Title);

function OrdersPerHourChart() {
  const [chartData, setChartData] = useState(null);
  const [pointStyle, setPointStyle] = useState('circle');

  useEffect(() => {
    const fetchOrdersPerHour = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products/category/smartphones');
        const data = await res.json();

        // Simulate orders per hour based on product count
        const hours = ['8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM'];

        const orders = hours.map(() =>
          Math.floor(Math.random() * (data.products.length / 2)) + 5 // random orders
        );

        setChartData({
          labels: hours,
          datasets: [
            {
              label: 'Orders per Hour',
              data: orders,
              borderColor: '#36a2eb',
              backgroundColor: 'rgba(54,162,235,0.2)',
              tension: 0.3,
              pointStyle: pointStyle,
              pointRadius: 8,
              pointHoverRadius: 12,
            }
          ]
        });
      } catch (error) {
        console.error('Error fetching orders per hour:', error);
      }
    };

    fetchOrdersPerHour();
  }, [pointStyle]);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 5
        }
      }
    }
  };

  if (!chartData) {
    return <div className="text-center mt-4">Loading Orders Per Hour Chart...</div>;
  }

  return (
    <div className="card p-3 mt-4 m-5" style={{ width: "80%" }}>
      <h5 className="fw-bold fs-5 text-center">Orders Per Hour</h5>
      <Line data={chartData} options={options} />
    </div>
  );
}

export default OrdersPerHourChart;
