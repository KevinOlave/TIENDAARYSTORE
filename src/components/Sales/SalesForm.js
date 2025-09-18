import React, { useState, useEffect } from 'react';  
import { motion } from 'framer-motion';  
import { supabase } from '../../supabaseClient';  
import { DollarSign, Package, ArrowRight, Check } from 'lucide-react';  

const SalesForm = () => {  
  const [products, setProducts] = useState([]);  
  const [selectedProduct, setSelectedProduct] = useState('');  
  const [quantity, setQuantity] = useState(1);  
  const [notes, setNotes] = useState('');  
  const [loading, setLoading] = useState(false);  
  const [success, setSuccess] = useState(false);  

  useEffect(() => {  
    fetchProducts();  
  }, []);  

  const fetchProducts = async () => {  
    const { data, error } = await supabase.from('products').select('*').order('name');  
    if (!error) {  
      setProducts(data || []);  
    }  
  };  

  const handleSubmit = async (e) => {  
    e.preventDefault();  
    setLoading(true);  

    const { data: { user } } = await supabase.auth.getUser();  
    if (!user || !selectedProduct) return;  

    const product = products.find(p => p.id === selectedProduct);  
    if (!product || product.stock < quantity) {  
      alert('Stock insuficiente o producto no válido');  
      setLoading(false);  
      return;  
    }  

    const totalPrice = product.price * quantity;  

    // Insert sale  
    const { error: saleError } = await supabase  
      .from('sales')  
      .insert({  
        user_id: user.id,  
        product_id: selectedProduct,  
        quantity,  
        total_price: totalPrice,  
        notes,  
      });  

    if (saleError) {  
      alert('Error al registrar la venta');  
      setLoading(false);  
      return;  
    }  

    // Update stock  
    const { error: stockError } = await supabase  
      .from('products')  
      .update({ stock: product.stock - quantity, updated_at: new Date().toISOString() })  
      .eq('id', selectedProduct);  

    if (stockError) {  
      alert('Venta registrada, pero error actualizando stock');  
    } else {  
      setSuccess(true);  
      setTimeout(() => setSuccess(false), 3000);  
      setQuantity(1);  
      setNotes('');  
      setSelectedProduct('');  
      fetchProducts();  
    }  

    setLoading(false);  
  };  

  return (  
    <div className="p-6">  
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Registrar Venta</h1>  

      <motion.div  
        initial={{ opacity: 0, y: 20 }}  
        animate={{ opacity: 1, y: 0 }}  
        className="bg-white rounded-xl p-6 shadow-md max-w-md"  
      >  
        <form onSubmit={handleSubmit} className="space-y-6">  
          <div>  
            <label className="block text-sm font-medium text-gray-700 mb-2">Producto</label>  
            <div className="relative">  
              <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />  
              <select  
                value={selectedProduct}  
                onChange={(e) => setSelectedProduct(e.target.value)}  
                required  
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
              >  
                <option value="">Selecciona un producto</option>  
                {products.map((product) => (  
                  <option key={product.id} value={product.id}>  
                    {product.name} - ${product.price} (Stock: {product.stock})  
                  </option>  
                ))}  
              </select>  
            </div>  
          </div>  

          <div>  
            <label className="block text-sm font-medium text-gray-700 mb-2">Cantidad</label>  
            <div className="relative">  
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />  
              <input  
                type="number"  
                value={quantity}  
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}  
                min="1"  
                required  
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
              />  
            </div>  
          </div>  

          <div>  
            <label className="block text-sm font-medium text-gray-700 mb-2">Notas (opcional)</label>  
            <textarea  
              value={notes}  
              onChange={(e) => setNotes(e.target.value)}  
              rows={3}  
              className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
              placeholder="Detalles adicionales..."  
            />  
          </div>  

          <motion.button  
            type="submit"  
            disabled={loading || !selectedProduct}  
            whileHover={{ scale: 1.02 }}  
            className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"  
          >  
            {loading ? (  
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>  
            ) : (  
              <Check className="w-5 h-5" />  
            )}  
            Registrar Venta  
          </motion.button>  

          {success && (  
            <motion.div  
              initial={{ opacity: 0, scale: 0.9 }}  
              animate={{ opacity: 1, scale: 1 }}  
              className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg text-center"  
            >  
              ¡Venta registrada exitosamente!  
            </motion.div>  
          )}  
        </form>  
      </motion.div>  
    </div>  
  );  
};  

export default SalesForm;