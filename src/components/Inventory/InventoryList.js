import React, { useState, useEffect } from 'react';  
import { motion, AnimatePresence } from 'framer-motion';  
import { supabase } from '../../supabaseClient';  
import { Package, Edit, Trash2, Plus, X, Save } from 'lucide-react';  

const InventoryList = () => {  
  const [products, setProducts] = useState([]);  
  const [loading, setLoading] = useState(true);  
  const [showModal, setShowModal] = useState(false);  
  const [modalType, setModalType] = useState('add'); // 'add' or 'edit'  
  const [currentProduct, setCurrentProduct] = useState({  
    name: '',  
    description: '',  
    price: '',  
    stock: '',  
    category: ''  
  });  
  const [saving, setSaving] = useState(false);  

  useEffect(() => {  
    fetchProducts();  
  }, []);  

  const fetchProducts = async () => {  
    const { data, error } = await supabase.from('products').select('*').order('name');  
    if (!error) {  
      setProducts(data || []);  
    }  
    setLoading(false);  
  };  

  const openModal = (type = 'add', product = null) => {  
    if (type === 'edit' && product) {  
      setCurrentProduct({  
        name: product.name,  
        description: product.description || '',  
        price: product.price.toString(),  
        stock: product.stock.toString(),  
        category: product.category || ''  
      });  
    } else {  
      setCurrentProduct({ name: '', description: '', price: '', stock: '', category: '' });  
    }  
    setModalType(type);  
    setShowModal(true);  
  };  

  const closeModal = () => {  
    setShowModal(false);  
    setCurrentProduct({ name: '', description: '', price: '', stock: '', category: '' });  
  };  

  const handleSave = async () => {  
    if (!currentProduct.name.trim() || !currentProduct.price || !currentProduct.stock) {  
      alert('Por favor completa los campos obligatorios');  
      return;  
    }  

    setSaving(true);  

    const productData = {  
      name: currentProduct.name.trim(),  
      description: currentProduct.description.trim(),  
      price: parseFloat(currentProduct.price),  
      stock: parseInt(currentProduct.stock),  
      category: currentProduct.category.trim() || null,  
      updated_at: new Date().toISOString()  
    };  

    let error = null;  
    if (modalType === 'add') {  
      const { data, error: insertError } = await supabase  
        .from('products')  
        .insert([productData])  
        .select();  
      error = insertError;  
      if (!error && data) {  
        setProducts(prev => [...prev, data[0]]);  
      }  
    } else if (modalType === 'edit') {  
      const { error: updateError } = await supabase  
        .from('products')  
        .update(productData)  
        .eq('id', currentProduct.id);  
      error = updateError;  
      if (!error) {  
        setProducts(prev =>  
          prev.map(p => (p.id === currentProduct.id ? { ...p, ...productData } : p))  
        );  
      }  
    }  

    if (error) {  
      alert('Error al guardar: ' + error.message);  
    } else {  
      closeModal();  
      alert(modalType === 'add' ? 'Producto agregado exitosamente' : 'Producto actualizado exitosamente');  
    }  

    setSaving(false);  
  };  

  const handleDelete = async (id, name) => {  
    if (confirm(`¿Seguro que quieres eliminar "${name}"? Esta acción no se puede deshacer.`)) {  
      const { error } = await supabase.from('products').delete().eq('id', id);  
      if (!error) {  
        setProducts(prev => prev.filter(p => p.id !== id));  
        alert('Producto eliminado exitosamente');  
      } else {  
        alert('Error al eliminar: ' + error.message);  
      }  
    }  
  };  

  if (loading) return <div className="p-6 text-center">Cargando productos...</div>;  

  return (  
    <div className="p-6">  
      <div className="flex justify-between items-center mb-6">  
        <h1 className="text-3xl font-bold text-gray-900">Inventario</h1>  
        <motion.button  
          onClick={() => openModal('add')}  
          whileHover={{ scale: 1.05 }}  
          whileTap={{ scale: 0.95 }}  
          className="bg-blue-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg hover:shadow-xl transition-all"  
        >  
          <Plus className="w-5 h-5" />  
          Nuevo Producto  
        </motion.button>  
      </div>  

      <div className="bg-white rounded-xl shadow-md overflow-hidden">  
        <table className="w-full">  
          <thead className="bg-gray-50">  
            <tr>  
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>  
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>  
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>  
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>  
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>  
            </tr>  
          </thead>  
          <tbody className="divide-y divide-gray-200">  
            {products.length === 0 ? (  
              <tr>  
                <td colSpan="5" className="px-6 py-12 text-center text-gray-500">  
                  No hay productos. ¡Agrega el primero!  
                </td>  
              </tr>  
            ) : (  
              products.map((product) => (  
                <motion.tr  
                  key={product.id}  
                  initial={{ opacity: 0, x: -20 }}  
                  animate={{ opacity: 1, x: 0 }}  
                  transition={{ delay: 0.1 }}  
                  className="hover:bg-gray-50"  
                >  
                  <td className="px-6 py-4 whitespace-nowrap">  
                    <div className="font-medium text-gray-900">{product.name}</div>  
                    {product.description && (  
                      <div className="text-sm text-gray-500">{product.description}</div>  
                    )}  
                  </td>  
                  <td className="px-6 py-4 whitespace-nowrap">  
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">  
                      {product.category || 'Sin categoría'}  
                    </span>  
                  </td>  
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">  
                    ${product.price.toFixed(2)}  
                  </td>  
                  <td className="px-6 py-4 whitespace-nowrap text-right">  
                    <span className={product.stock < 5 ? 'text-red-600 font-semibold' : 'text-gray-900'}>  
                      {product.stock}  
                    </span>  
                  </td>  
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">  
                    <motion.button  
                      onClick={() => openModal('edit', product)}  
                      whileHover={{ scale: 1.1 }}  
                      className="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-50"  
                      title="Editar"  
                    >  
                      <Edit className="w-4 h-4" />  
                    </motion.button>  
                    <motion.button  
                      onClick={() => handleDelete(product.id, product.name)}  
                      whileHover={{ scale: 1.1 }}  
                      className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-50"  
                      title="Eliminar"  
                    >  
                      <Trash2 className="w-4 h-4" />  
                    </motion.button>  
                  </td>  
                </motion.tr>  
              ))  
            )}  
          </tbody>  
        </table>  
      </div>  

      {/* Modal para agregar/editar */}  
      <AnimatePresence>  
        {showModal && (  
          <motion.div  
            initial={{ opacity: 0 }}  
            animate={{ opacity: 1 }}  
            exit={{ opacity: 0 }}  
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"  
            onClick={closeModal}  
          >  
            <motion.div  
              initial={{ scale: 0.9, opacity: 0 }}  
              animate={{ scale: 1, opacity: 1 }}  
              exit={{ scale: 0.9, opacity: 0 }}  
              className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200"  
              onClick={(e) => e.stopPropagation()}  
            >  
              <div className="flex justify-between items-center mb-6">  
                <h2 className="text-2xl font-bold text-gray-900">  
                  {modalType === 'add' ? 'Nuevo Producto' : 'Editar Producto'}  
                </h2>  
                <motion.button  
                  onClick={closeModal}  
                  whileHover={{ scale: 1.1 }}  
                  className="text-gray-400 hover:text-gray-600"  
                >  
                  <X className="w-6 h-6" />  
                </motion.button>  
              </div>  

              <div className="space-y-4">  
                <div>  
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre *</label>  
                  <input  
                    type="text"  
                    value={currentProduct.name}  
                    onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}  
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
                    placeholder="Nombre del producto"  
                    required  
                  />  
                </div>  

                <div>  
                  <label className="block text-sm font-medium text-gray-700 mb-2">Descripción</label>  
                  <textarea  
                    value={currentProduct.description}  
                    onChange={(e) => setCurrentProduct({ ...currentProduct, description: e.target.value })}  
                    rows={3}  
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
                    placeholder="Descripción opcional"  
                  />  
                </div>  

                <div className="grid grid-cols-2 gap-4">  
                  <div>  
                    <label className="block text-sm font-medium text-gray-700 mb-2">Precio *</label>  
                    <input  
                      type="number"  
                      step="0.01"  
                      value={currentProduct.price}  
                      onChange={(e) => setCurrentProduct({ ...currentProduct, price: e.target.value })}  
                      className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
                      placeholder="0.00"  
                      required  
                    />  
                  </div>  
                  <div>  
                    <label className="block text-sm font-medium text-gray-700 mb-2">Stock *</label>  
                    <input  
                      type="number"  
                      value={currentProduct.stock}  
                      onChange={(e) => setCurrentProduct({ ...currentProduct, stock: e.target.value })}  
                      className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
                      placeholder="0"  
                      required  
                    />  
                  </div>  
                </div>  

                <div>  
                  <label className="block text-sm font-medium text-gray-700 mb-2">Categoría</label>  
                  <input  
                    type="text"  
                    value={currentProduct.category}  
                    onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value })}  
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
                    placeholder="Ej: Electrónicos"  
                  />  
                </div>  

                <div className="flex gap-3 pt-4">  
                  <motion.button  
                    onClick={handleSave}  
                    disabled={saving}  
                    whileHover={{ scale: 1.02 }}  
                    className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"  
                  >  
                    {saving ? (  
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>  
                    ) : (  
                      <Save className="w-5 h-5" />  
                    )}  
                    {saving ? 'Guardando...' : 'Guardar'}  
                  </motion.button>  
                  <motion.button  
                    onClick={closeModal}  
                    whileHover={{ scale: 1.02 }}  
                    disabled={saving}  
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 disabled:opacity-50"  
                  >  
                    Cancelar  
                  </motion.button>  
                </div>  
              </div>  
            </motion.div>  
          </motion.div>  
        )}  
      </AnimatePresence>  
    </div>  
  );  
};  

export default InventoryList;