import React from 'react';  
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';  
import { AuthProvider, useAuth } from './contexts/AuthContext';  
import Login from './components/Auth/Login';  
import Register from './components/Auth/Register';  
import Callback from './components/Auth/Callback';  
import Sidebar from './components/Navigation/Sidebar';  
import Dashboard from './components/Dashboard';  
import InventoryList from './components/Inventory/InventoryList';  
import SalesForm from './components/Sales/SalesForm';  
import MonthlyReport from './components/Reports/MonthlyReport';  

const ProtectedRoute = ({ children }) => {  
  const { user, loading } = useAuth();  

  if (loading) {  
    return (  
      <div className="min-h-screen flex items-center justify-center bg-gray-50">  
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>  
      </div>  
    );  
  }  

  return user ? children : <Navigate to="/login" />;  
};  

const AppContent = () => {  
  const { user } = useAuth();  

  return (  
    <div className="flex">  
      {user && <Sidebar />}  
      <main className={user ? 'ml-64 flex-1' : 'w-full'}>  
        <Routes>  
          <Route path="/login" element={<Login />} />  
          <Route path="/register" element={<Register />} />  
          <Route path="/auth/callback" element={<Callback />} />  
          <Route  
            path="/dashboard"  
            element={  
              <ProtectedRoute>  
                <Dashboard />  
              </ProtectedRoute>  
            }  
          />  
          <Route  
            path="/inventory"  
            element={  
              <ProtectedRoute>  
                <InventoryList />  
              </ProtectedRoute>  
            }  
          />  
          <Route  
            path="/sales"  
            element={  
              <ProtectedRoute>  
                <SalesForm />  
              </ProtectedRoute>  
            }  
          />  
          <Route  
            path="/reports"  
            element={  
              <ProtectedRoute>  
                <MonthlyReport />  
              </ProtectedRoute>  
            }  
          />  
          <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />  
        </Routes>  
      </main>  
    </div>  
  );  
};  

const App = () => {  
  return (  
    <AuthProvider>  
      <Router>  
        <AppContent />  
      </Router>  
    </AuthProvider>  
  );  
};  

export default App;