import React, { useState, useEffect } from 'react';  
import { motion } from 'framer-motion';  
import { supabase } from '../../supabaseClient';  
import { AlertTriangle, DollarSign, Package, Calendar } from 'lucide-react';  
import { format, startOfMonth, endOfMonth } from 'date-fns';  

const Dashboard = () => {  
  const [stats, setStats] = useState({  
    totalSales: 0,  
    totalProducts: 0,  
    lowStock: 0,  
    monthlySales: 0,  
  });  
  const [recentSales, setRecentSales] = useState([]);  

  useEffect(() => {  
    fetchStats();  
    fetchRecentSales();  
  }, []);  

  const fetchStats = async () => {  
    const { data: { user } } = await supabase.auth.getUser();  
    if (!user) return;  

    const { data: salesData } = await supabase  
      .from('sales')  
      .select('total_price')  
      .eq('user_id', user.id);  

    const totalSales = salesData ? salesData.reduce((sum, sale) => sum + parseFloat(sale.total_price), 0) : 0;  

    const { data: productsData } = await supabase.from('products').select('*');  
    const totalProducts = productsData ? productsData.length : 0;  
    const lowStock = productsData ? productsData.filter(p => p.stock < 5).length : 0;  

    const now = new Date();  
    const startMonth = startOfMonth(now);  
    const endMonth = endOfMonth(now);  

    const { data: monthlyData } = await supabase  
      .from('sales')  
      .select('total_price')  
      .eq('user_id', user.id)  
      .gte('sale_date', startMonth.toISOString())  
      .lte('sale_date', endMonth.toISOString());  

    const monthlySales = monthlyData ? monthlyData.reduce((sum, sale) => sum + parseFloat(sale.total_price), 0) : 0;  

    setStats({ totalSales, totalProducts, lowStock, monthlySales });  
  };  

  const fetchRecentSales = async () => {  
    const { data: { user } } = await supabase.auth.getUser();  
    if (!user) return;  

    const { data, error } = await supabase  
      .from('sales')  
      .select('*, products(name, price)')  
      .eq('user_id', user.id)  
      .order('sale_date', { ascending: false })  
      .limit(5);  

    if (!error) {  
      setRecentSales(data || []);  
    }  
  };  

  return (  
    <div className="p-6">  
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>  

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">  
        <motion.div  
          initial={{ opacity: 0, y: 20 }}  
          animate={{ opacity: 1, y: 0 }}  
          className="bg-white rounded-xl p-6 shadow-md border border-gray-200"  
        >  
          <div className="flex items-center justify-between">  
            <div>  
              <p className="text-sm font-medium text-gray-600">Ventas Totales</p>  
              <p className="text-2xl font-bold text-gray-900">${stats.totalSales.toFixed(2)}</p>  
            </div>  
            <DollarSign className="w-8 h-8 text-green-500" />  
          </div>  
        </motion.div>  

        <motion.div  
          initial={{ opacity: 0, y: 20 }}  
          animate={{ opacity: 1, y: 0 }}  
          transition={{ delay: 0.1 }}  
          className="bg-white rounded-xl p-6 shadow-md border border-gray-200"  
        >  
          <div className="flex items-center justify-between">  
            <div>  
              <p className="text-sm font-medium text-gray-600">Productos</p>  
              <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>  
            </div>  
            <Package className="w-8 h-8 text-blue-500" />  
          </div>  
        </motion.div>  

        <motion.div  
          initial={{ opacity: 0, y: 20 }}  
          animate={{ opacity: 1, y: 0 }}  
          transition={{ delay: 0.2 }}  
          className="bg-white rounded-xl p-6 shadow-md border border-gray-200"  
        >  
          <div className="flex items-center justify-between">  
            <div>  
              <p className="text-sm font-medium text-gray-600">Stock Bajo</p>  
              <p className="text-2xl font-bold text-gray-900">{stats.lowStock}</p>  
            </div>  
            <AlertTriangle className="w-8 h-8 text-yellow-500" />  
          </div>  
        </motion.div>  

        <motion.div  
          initial={{ opacity: 0, y: 20 }}  
          animate={{ opacity: 1, y: 0 }}  
          transition={{ delay: 0.3 }}  
          className="bg-white rounded-xl p-6 shadow-md border border-gray-200"  
        >  
          <div className="flex items-center justify-between">  
            <div>  
              <p className="text-sm font-medium text-gray-600">Ventas Este Mes</p>  
              <p className="text-2xl font-bold text-gray-900">${stats.monthlySales.toFixed(2)}</p>  
            </div>  
            <Calendar className="w-8 h-8 text-purple-500" />  
          </div>  
        </motion.div>  
      </div>  

      <motion.div  
        initial={{ opacity: 0, y: 20 }}  
        animate={{ opacity: 1, y: 0 }}  
        transition={{ delay: 0.4 }}  
        className="bg-white rounded-xl p-6 shadow-md border border-gray-200"  
      >  
        <h2 className="text-xl font-bold text-gray-900 mb-4">Ventas Recientes</h2>  
        <div className="space-y-4">  
          {recentSales.length === 0 ? (  
            <p className="text-gray-500">No hay ventas recientes.</p>  
          ) : (  
            recentSales.map((sale) => (  
              <div key={sale.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">  
                <div>  
                  <p className="font-medium">{sale.products?.name || 'Producto desconocido'}</p>  
                  <p className="text-sm text-gray-500">x{sale.quantity} - ${sale.total_price}</p>  
                </div>  
                <p className="text-sm text-gray-500">{format(new Date(sale.sale_date), 'dd/MM/yyyy')}</p>  
              </div>  
            ))  
          )}  
        </div>  
      </motion.div>  
    </div>  
  );  
};  

export default Dashboard;