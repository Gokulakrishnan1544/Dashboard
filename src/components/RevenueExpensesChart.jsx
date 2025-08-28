import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register chart elements
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function RevenueExpensesChart() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const fetchRevenueExpenses = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products/category/smartphones');
        const data = await res.json();

        const months = ['January', 'February', 'March', 'April', 'May', 'June'];

        // Generate monthly revenue based on price * random sales qty
        const monthlyRevenue = months.map(() =>
          data.products.reduce((total, p) => {
            const qtySold = Math.floor(Math.random() * 8) + 3; // Random between 3–10
            return total + p.price * qtySold;
          }, 0)
        );

        // Expenses as a random percentage of revenue (between 40% and 70%)
        const monthlyExpenses = monthlyRevenue.map(revenue =>
          Math.floor(revenue * (Math.random() * 0.3 + 0.4))
        );

        setChartData({
          labels: months,
          datasets: [
            {
              label: 'Revenue ($)',
              data: monthlyRevenue,
              backgroundColor: '#28a745',
            },
            {
              label: 'Expenses ($)',
              data: monthlyExpenses,
              backgroundColor: '#dc3545',
            },
          ],
        });
      } catch (error) {
        console.error('Error fetching revenue/expenses:', error);
      }
    };

    fetchRevenueExpenses();
  }, []);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  if (!chartData) {
    return <div className="text-center mt-4">Loading Revenue vs Expenses Chart...</div>;
  }

  return (
    <div className="card p-3 mt-4 m-5" style={{ width: '80%' }}>
      <h5 className="fw-bold fs-5 text-center">Revenue vs Expenses</h5>
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default RevenueExpensesChart;
