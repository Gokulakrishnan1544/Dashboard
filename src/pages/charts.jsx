import SalesChart from "../components/Saleschart";
import RevenueExpensesChart from "../components/RevenueExpensesChart";
import TopProduct from "../components/TopProductsChart";
import OrdersPerHourChart from "../components/OrderPerHourChart";

function Charts(){
    return (
        <>
        <div>
            {/* <h2>welcome to Charts</h2> */}

            <SalesChart/>
            <RevenueExpensesChart/>
            <OrdersPerHourChart/>
            <TopProduct/>
        </div>
        </>
    )

}
export default Charts;