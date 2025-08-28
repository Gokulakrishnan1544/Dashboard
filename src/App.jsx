import './App.css'
import { Route, Routes, Navigate } from 'react-router-dom'
import Layouts from './layouts/layouts'
import Charts from './pages/charts'
import Dashboard from './pages/dashbaord'
import Chat from './pages/chat'
import Products from './pages/products'
import Customer from './pages/customers'
import Mailbox from './pages/mailbox'
import Settings from './pages/settings'
import ProductDetail from './pages/productsdetails'
import ProductAction from './pages/productAction'
import CustomersDetails from './pages/customersdetails'
import Login from './vaildation/login'
import Registration from './vaildation/registration'
import ProtectedRoute from './vaildation/protectedroute'
import CustomersAction from './pages/customerAction'
import CreateProduct from './pages/CreateProducts'
import CreateCustomer from './pages/CreateCustomer'

function App() {

  return (
    <>

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Public routes OUTSIDE layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />

        {/* Protected Routes inside layout */}
        <Route  
          element={
            <ProtectedRoute>
              <Layouts />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="Charts" element={<Charts />} />
          <Route path="Chat" element={<Chat />} />
          <Route path="Products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/update/:id" element={<ProductAction />} />
          <Route path="/createproduct" element={<CreateProduct />} />
          <Route path="customers" element={<Customer />} />
          <Route path="/customer/:id" element={<CustomersDetails />} />
          <Route path="/customers/update/:id" element={<CustomersAction/>} />
          <Route path="/createcustomer" element={<CreateCustomer/>} />
          <Route path="Mailbox" element={<Mailbox />} />
          <Route path="Settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<h2>404-Page Not Found</h2>} />
      </Routes>

      
    </>
  )
}

export default App;
