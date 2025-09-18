import React, { useState, useEffect } from 'react';  
import { motion } from 'framer-motion';  
import { supabase } from '../../supabaseClient';  
import { BarChart3, Calendar, Download } from 'lucide-react';  
import { format, startOfMonth, addMonths, parseISO } from 'date-fns';  

const MonthlyReport = () => {  
  const [monthlySales, setMonthlySales] = useState([]);  
  const [loading, setLoading] = useState(true);  

  useEffect(() => {  
    fetchMonthlySales();  
  }, []);  

  const fetchMonthlySales = async () => {  
    const { data: { user } } = await supabase.auth.getUser();  
    if (!user) return;  

    const now = new Date();  
    const months = [];  
    for (let i = 5; i >= 0; i--) {  
      const monthStart = startOfMonth(addMonths(now, -i));  
      const monthEnd = addMonths(monthStart, 1);  
      months.push({ start: monthStart, end: monthEnd });  
    }  

    const salesData = [];  

    for (const month of months) {  
      const { data } = await supabase  
        .from('sales')  
        .select('total_price, sale_date')  
        .eq('user_id', user.id)  
        .gte('sale_date', month.start.toISOString())  
        .lt('sale_date', month.end.toISOString());  

      const total = data ? data.reduce((sum, sale) => sum + parseFloat(sale.total_price), 0) : 0;  
      const monthName = format(month.start, 'MMM yyyy');  

      salesData.push({ month: monthName, total });  
    }  

    setMonthlySales(salesData);  
    setLoading(false);  
  };  

  const maxSales = Math.max(...monthlySales.map(s => s.total), 100);  

  if (loading) return <div className="p-6">Cargando reportes...</div>;  

  return (  
    <div className="p-6">  
      <div className="flex justify-between items-center mb-6">  
        <div className="flex items-center gap-3">  
          <h1 className="text-3xl font-bold text-gray-900">Reportes Mensuales</h1>  
          <BarChart3 className="w-8 h-8 text-blue-600" />  
        </div>  
        <motion.button  
          whileHover={{ scale: 1.05 }}  
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"  
        >  
          <Download className="w-4 h-4" />  
          Exportar  
        </motion.button>  
      </div>  

      <motion.div  
        initial={{ opacity: 0, y: 20 }}  
        animate={{ opacity: 1, y: 0 }}  
        className="bg-white rounded-xl p-6 shadow-md"  
      >  
        <div className="space-y-8">  
          {monthlySales.map((monthData, index) => (  
            <div key={index} className="flex items-end gap-4 h-20">  
              <div className="flex-1">  
                <div className="bg-gray-200 rounded-lg h-full flex items-end">  
                  <motion.div  
                    initial={{ height: 0 }}  
                    animate={{ height: `${(monthData.total / maxSales) * 100}%` }}  
                    className="bg-gradient-to-t from-blue-500 to-blue-300 rounded-lg w-full"  
                    style={{ transition: 'height 0.5s ease' }}  
                  />  
                </div>  
              </div>  
              <div className="text-right">  
                <p className="font-bold text-gray-900">${monthData.total.toFixed(2)}</p>  
                <p className="text-sm text-gray-500">{monthData.month}</p>  
              </div>  
            </div>  
          ))}  
        </div>  

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">  
          {monthlySales.slice(0, 3).map((monthData, index) => (  
            <motion.div  
              key={index}  
              className="bg-gray-50 p-4 rounded-lg text-center"  
            >  
              <p className="text-sm text-gray-600">{monthData.month}</p>  
              <p className="text-2xl font-bold text-gray-900">${monthData.total.toFixed(2)}</p>  
            </motion.div>  
          ))}  
        </div>  
      </motion.div>  
    </div>  
  );  
};  

export default MonthlyReport;