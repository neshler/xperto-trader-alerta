import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, LogOut, Image as ImageIcon } from 'lucide-react';

// Asegúrate de que estas claves sean las correctas para tu proyecto Supabase
const supabaseUrl = 'https://ywkciuhkedvtcybynubt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3a2NpdWhrZWR2dGN5YnludWJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwNTk1NTcsImV4cCI6MjA3MTYzNTU1N30.saQ4GvyPTRcW10i_c3yQFx8H-3roav9a12fssCePBg0';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const AdminPanel = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdminLoggedIn');
    if (!isAdmin) {
      navigate('/admin-login');
      return;
    }
    fetchComments();
  }, [navigate]);

  const fetchComments = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }
      setComments(data);
    } catch (err) {
      console.error('Error al cargar comentarios:', err.message);
      setError('No se pudieron cargar los comentarios. Inténtalo de nuevo más tarde. Asegúrate de que las claves de Supabase sean correctas y las políticas de RLS estén configuradas.');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      const { error } = await supabase
        .from('comments')
        .update({ is_approved: true })
        .eq('id', id);

      if (error) {
        throw error;
      }
      fetchComments();
    } catch (err) {
      console.error('Error al aprobar comentario:', err.message);
      setError('Error al aprobar el comentario.');
    }
  };

  const handleDelete = async (id, imageUrl) => {
    try {
      if (imageUrl) {
        const urlParts = imageUrl.split('/');
        const bucketNameIndex = urlParts.indexOf('storage') + 1;
        const bucketName = urlParts[bucketNameIndex];
        const filePath = urlParts.slice(bucketNameIndex + 1).join('/');

        const { error: deleteImageError } = await supabase.storage
          .from(bucketName)
          .remove([filePath]);

        if (deleteImageError) {
          console.warn('Advertencia: No se pudo eliminar la imagen del storage:', deleteImageError.message);
        }
      }

      const { error } = await supabase
        .from('comments')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }
      fetchComments();
    } catch (err) {
      console.error('Error al eliminar comentario:', err.message);
      setError('Error al eliminar el comentario.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    navigate('/admin-login');
  };

  if (loading) {
    return <p className="text-center text-gray-600 mt-8">Cargando comentarios...</p>;
  }

  if (error) {
    return <p className="text-center text-red-600 mt-8">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-4 md:p-8">
      <div className="container mx-auto max-w-4xl bg-white p-6 rounded-lg shadow-xl">
        <div className="flex justify-between items-center mb-6 border-b-4 border-red-500 pb-4">
          <h2 className="text-3xl font-bold text-gray-800">Panel de Administración de Comentarios</h2>
          <motion.button
            onClick={handleLogout}
            className="bg-gray-700 hover:bg-gray-800 text-white font-bold py-2 px-4 rounded-lg flex items-center transition-all duration-300 shadow-md hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut className="w-5 h-5 mr-2" />
            Cerrar Sesión
          </motion.button>
        </div>

        {comments.length === 0 ? (
          <p className="text-center text-gray-600">No hay comentarios pendientes.</p>
        ) : (
          <div className="space-y-6">
            <AnimatePresence>
              {comments.map((comment) => (
                <motion.div
                  key={comment.id}
                  className={`p-6 rounded-lg shadow-md border ${comment.is_approved ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-gray-800 font-semibold text-lg mb-2">{comment.author_name}</p>
                  <p className="text-gray-700 leading-relaxed mb-3">{comment.comment_text}</p>
                  {comment.image_url && (
                    <motion.div
                      className="mt-4 mb-3 p-2 bg-gray-100 rounded-lg flex items-center space-x-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <ImageIcon className="w-5 h-5 text-gray-600" />
                      <a
                        href={comment.image_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm font-medium"
                      >
                        Ver Captura de Pantalla
                      </a>
                    </motion.div>
                  )}
                  <p className="text-gray-500 text-sm mb-4">
                    Enviado el: {new Date(comment.created_at).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                  <div className="flex space-x-4">
                    {!comment.is_approved && (
                      <motion.button
                        onClick={() => handleApprove(comment.id)}
                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg flex items-center transition-all duration-300 shadow-md hover:shadow-lg"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Aprobar
                      </motion.button>
                    )}
                    <motion.button
                      onClick={() => handleDelete(comment.id, comment.image_url)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg flex items-center transition-all duration-300 shadow-md hover:shadow-lg"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <XCircle className="w-5 h-5 mr-2" />
                      Eliminar
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;