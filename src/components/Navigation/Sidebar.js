import React from 'react';  
import { motion } from 'framer-motion';  
import { LayoutDashboard, Package, DollarSign, BarChart3, LogOut } from 'lucide-react';  
import { useNavigate, useLocation } from 'react-router-dom';  
import { useAuth } from '../../contexts/AuthContext';  

const Sidebar = () => {  
  const navigate = useNavigate();  
  const location = useLocation();  
  const { signOut } = useAuth();  

  const menuItems = [  
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },  
    { path: '/inventory', icon: Package, label: 'Inventario' },  
    { path: '/sales', icon: DollarSign, label: 'Registrar Venta' },  
    { path: '/reports', icon: BarChart3, label: 'Reportes Mensuales' },  
  ];  

  const handleLogout = async () => {  
    await signOut();  
  };  

  return (  
    <motion.div  
      initial={{ x: -250 }}  
      animate={{ x: 0 }}  
      className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-40"  
    >  
      <div className="p-6">  
        <h2 className="text-xl font-bold text-gray-800">ARY STORE</h2>  
      </div>  
      <nav className="mt-8">  
        {menuItems.map((item) => (  
          <motion.button  
            key={item.path}  
            onClick={() => navigate(item.path)}  
            whileHover={{ x: 4 }}  
            className={`w-full flex items-center gap-3 px-6 py-4 text-left transition-all duration-200 ${  
              location.pathname === item.path  
                ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'  
                : 'text-gray-600 hover:bg-gray-50'  
            }`}  
          >  
            <item.icon className="w-5 h-5" />  
            {item.label}  
          </motion.button>  
        ))}  
      </nav>  
      <div className="absolute bottom-0 w-full p-6">  
        <motion.button  
          onClick={handleLogout}  
          whileHover={{ x: 4 }}  
          className="w-full flex items-center gap-3 text-red-600 hover:bg-red-50 px-6 py-4 rounded-lg transition-all"  
        >  
          <LogOut className="w-5 h-5" />  
          Salir  
        </motion.button>  
      </div>  
    </motion.div>  
  );  
};  

export default Sidebar;