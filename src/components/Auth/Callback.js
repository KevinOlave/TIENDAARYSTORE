import { useEffect } from 'react';  
import { useNavigate } from 'react-router-dom';  
import { supabase } from '../../supabaseClient';  
import { useAuth } from '../../contexts/AuthContext';  

const Callback = () => {  
  const navigate = useNavigate();  
  const { user } = useAuth();  

  useEffect(() => {  
    if (user) {  
      navigate('/dashboard');  
    }  

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {  
      if (event === 'SIGNED_IN' && session?.user) {  
        navigate('/dashboard');  
      }  
    });  

    return () => subscription.unsubscribe();  
  }, [navigate, user]);  

  return (  
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">  
      <div className="text-center">  
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>  
        <p className="text-gray-600">Verificando tu cuenta...</p>  
      </div>  
    </div>  
  );  
};  

export default Callback;