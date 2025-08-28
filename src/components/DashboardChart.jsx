import { useEffect, useState } from 'react';
import { FaShoppingCart, FaDollarSign, FaUserPlus, FaBoxOpen } from 'react-icons/fa';

function DashboardChart() {
  const [info, setInfo] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products/category/smartphones');
        const data = await res.json(); 

        const totalOrders = data.products.length;
        const totalRevenue = data.products.reduce((sum, p) => sum + p.price * p.stock, 0);
        const newCustomers = 30;
        const topProduct = data.products.reduce((prev, curr) => (curr.stock > prev.stock ? curr : prev));

        setInfo([
          { icon: <FaShoppingCart />, label: 'Total Orders', value: totalOrders, bg: 'primary' },
          { icon: <FaDollarSign />, label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, bg: 'success' },
          { icon: <FaUserPlus />, label: 'New Customers', value: newCustomers, bg: 'warning' },
          { icon: <FaBoxOpen />, label: 'Top Product', value: topProduct.title, bg: 'info' },
        ]);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="text-center mt-4">Loading Dashboard...</div>;
  }

  return (
    <div className="row mt-3 p-4 m-1" style={{ width: "100%" }}>
      {info.map((item) => (
        <div className="col-md-3 mb-3" >
          <div className={`card text-white bg-${item.bg} h-100`}>
            <div className="card-body d-flex align-items-center justify-content-between">
              <div>
                <h6>{item.label}</h6>
                <h4>{item.value}</h4>
              </div>
              <div style={{ fontSize: '30px' }}>{item.icon}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardChart;
