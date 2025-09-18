import React, { useState } from 'react';  
import { motion } from 'framer-motion';  
import { supabase } from '../../supabaseClient';  
import { useNavigate, Link } from 'react-router-dom';  
import { Mail, Lock, User, ArrowRight } from 'lucide-react';  

const Register = () => {  
  const [email, setEmail] = useState('');  
  const [password, setPassword] = useState('');  
  const [fullName, setFullName] = useState('');  
  const [loading, setLoading] = useState(false);  
  const [error, setError] = useState('');  
  const navigate = useNavigate();  

  const handleRegister = async (e) => {  
    e.preventDefault();  
    setLoading(true);  
    setError('');  

    const { data, error: authError } = await supabase.auth.signUp({  
      email,  
      password,  
      options: {  
        data: { full_name: fullName },  
      },  
    });  

    setLoading(false);  

    if (authError) {  
      setError(authError.message);  
      return;  
    }  

    if (data.user) {  
      alert('¡Registro exitoso! Revisa tu email para verificar la cuenta.');  
      navigate('/login');  
    }  
  };  

  const callback = /codesandbox\.io/.test(window.location.href)  
    ? 'https://www.nerd.lat/es/workspace/jx71msrq05sktnbgxw7cbqwh757qtaq6/j976vxqvjg92pd06qm5pmr32k17qv8en'  
    : `${window.location.origin}/auth/callback`;  

  const handleGoogleRegister = async () => {  
    await supabase.auth.signInWithOAuth({  
      provider: 'google',  
      options: {  
        redirectTo: callback,  
      },  
    });  
  };  

  return (  
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">  
      <motion.div  
        initial={{ opacity: 0, y: 20 }}  
        animate={{ opacity: 1, y: 0 }}  
        className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md shadow-2xl border border-white/20"  
      >  
        <div className="text-center mb-8">  
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">  
            ARY STORE  
          </h1>  
          <p className="text-gray-600">Crea tu cuenta para empezar</p>  
        </div>  

        <form onSubmit={handleRegister} className="space-y-6">  
          <div>  
            <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>  
            <div className="relative">  
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />  
              <input  
                type="text"  
                value={fullName}  
                onChange={(e) => setFullName(e.target.value)}  
                required  
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"  
                placeholder="Tu nombre"  
              />  
            </div>  
          </div>  

          <div>  
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>  
            <div className="relative">  
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />  
              <input  
                type="email"  
                value={email}  
                onChange={(e) => setEmail(e.target.value)}  
                required  
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"  
                placeholder="tu@email.com"  
              />  
            </div>  
          </div>  

          <div>  
            <label className="block text-sm font-medium text-gray-700 mb-2">Contraseña</label>  
            <div className="relative">  
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />  
              <input  
                type="password"  
                value={password}  
                onChange={(e) => setPassword(e.target.value)}  
                required  
                minLength={6}  
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"  
                placeholder="Mínimo 6 caracteres"  
              />  
            </div>  
          </div>  

          {error && (  
            <motion.p  
              initial={{ opacity: 0 }}  
              animate={{ opacity: 1 }}  
              className="text-red-500 text-sm text-center"  
            >  
              {error}  
            </motion.p>  
          )}  

          <motion.button  
            type="submit"  
            disabled={loading}  
            whileHover={{ scale: 1.02 }}  
            whileTap={{ scale: 0.98 }}  
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"  
          >  
            {loading ? (  
              <>  
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>  
                Registrando...  
              </>  
            ) : (  
              <>  
                <ArrowRight className="w-5 h-5" />  
                Registrarse  
              </>  
            )}  
          </motion.button>  
        </form>  

        <div className="mt-6 text-center">  
          <button  
            onClick={handleGoogleRegister}  
            className="w-full bg-white border-2 border-gray-200 rounded-xl py-3 font-semibold text-gray-700 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"  
          >  
            <div className="w-5 h-5 bg-red-500 rounded"></div>  
            Registrarse con Google  
          </button>  
        </div>  

        <p className="text-center mt-6 text-sm text-gray-600">  
          ¿Ya tienes cuenta?{' '}  
          <Link to="/login" className="text-blue-600 hover:underline font-medium">  
            Inicia sesión  
          </Link>  
        </p>  
      </motion.div>  
    </div>  
  );  
};  

export default Register;