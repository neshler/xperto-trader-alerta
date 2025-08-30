import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';

// Asegúrate de que estas claves sean las correctas para tu proyecto Supabase
const supabaseUrl = 'https://ywkciuhkedvtcybynubt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3a2NpdWhrZWR2dGN5YnludWJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwNTk1NTcsImV4cCI6MjA3MTYzNTU1N30.saQ4GvyPTRcW10i_c3yQFx8H-3roav9a12fssCePBg0';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const CommentList = ({ refreshTrigger }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSupabaseReady, setIsSupabaseReady] = useState(false); // Nuevo estado para verificar Supabase

  useEffect(() => {
    // Pequeña verificación para ver si Supabase está "vivo"
    supabase.from('comments').select('id').limit(1)
      .then(() => setIsSupabaseReady(true))
      .catch(err => {
        console.error("Supabase no responde en CommentList:", err);
        setError("Error de conexión con el servidor de comentarios. Inténtalo más tarde.");
        setIsSupabaseReady(false);
      });
  }, []);

  useEffect(() => {
    if (!isSupabaseReady) return; // No intentar cargar si Supabase no está listo

    const fetchComments = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error } = await supabase
          .from('comments')
          .select('*')
          .eq('is_approved', true)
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

    fetchComments();
  }, [refreshTrigger, isSupabaseReady]); // Depende de refreshTrigger y de que Supabase esté listo

  if (!isSupabaseReady && !error) {
    return <p className="text-center text-gray-600 mt-8">Conectando con el servidor de comentarios...</p>;
  }

  if (loading) {
    return <p className="text-center text-gray-600 mt-8">Cargando comentarios...</p>;
  }

  if (error) {
    return <p className="text-center text-red-600 mt-8">{error}</p>;
  }

  return (
    <div className="mt-8 space-y-6">
      {comments.length === 0 ? (
        <p className="text-center text-gray-600">Aún no hay comentarios aprobados. ¡Sé el primero en compartir tu historia!</p>
      ) : (
        <AnimatePresence>
          {comments.map((comment) => (
            <motion.div
              key={comment.id}
              className="bg-white p-6 rounded-lg shadow-md border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-gray-800 font-semibold text-lg mb-2">{comment.author_name}</p>
              <p className="text-gray-700 leading-relaxed">{comment.comment_text}</p>
              {comment.image_url && (
                <motion.img
                  src={comment.image_url}
                  alt="Evidencia del comentario"
                  className="mt-4 rounded-lg max-h-64 w-auto object-contain mx-auto border border-gray-200 shadow-sm"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.3 }}
                />
              )}
              <p className="text-gray-500 text-sm mt-3 text-right">
                {new Date(comment.created_at).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
};

export default CommentList;