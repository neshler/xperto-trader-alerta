import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { Image as ImageIcon } from 'lucide-react';

// Asegúrate de que estas claves sean las correctas para tu proyecto Supabase
const supabaseUrl = 'https://ywkciuhkedvtcybynubt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3a2NpdWhrZWR2dGN5YnludWJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwNTk1NTcsImV4cCI6MjA3MTYzNTU1N30.saQ4GvyPTRcW10i_c3yQFx8H-3roav9a12fssCePBg0';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const CommentForm = ({ onCommentAdded }) => {
  const [authorName, setAuthorName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSupabaseReady, setIsSupabaseReady] = useState(false); // Nuevo estado para verificar Supabase

  useEffect(() => {
    // Pequeña verificación para ver si Supabase está "vivo"
    // Esto es más para depuración, no una verificación de conexión robusta
    supabase.from('comments').select('id').limit(1)
      .then(() => setIsSupabaseReady(true))
      .catch(err => {
        console.error("Supabase no responde en CommentForm:", err);
        setMessage("Error de conexión con el servidor de comentarios. Inténtalo más tarde.");
        setIsError(true);
        setIsSupabaseReady(false);
      });
  }, []);

  const handleFileChange = (e) => {
    setMessage(''); // Limpiar mensajes anteriores
    setIsError(false);

    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      const maxSize = 5 * 1024 * 1024; // 5 MB

      if (!allowedTypes.includes(file.type)) {
        setMessage('Solo se permiten imágenes (JPG, PNG, GIF, WEBP).');
        setIsError(true);
        setImageFile(null);
        return;
      }

      if (file.size > maxSize) {
        setMessage('La imagen es demasiado grande. El tamaño máximo es 5 MB.');
        setIsError(true);
        setImageFile(null);
        return;
      }

      setImageFile(file);
    } else {
      setImageFile(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);
    setLoading(true);

    if (!authorName.trim() || !commentText.trim()) {
      setMessage('Por favor, completa tu nombre y tu experiencia.');
      setIsError(true);
      setLoading(false);
      return;
    }

    let imageUrl = null;
    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`; // Nombre único
      const filePath = `public/${fileName}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('comment_images')
        .upload(filePath, imageFile, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) {
        console.error('Error al subir la imagen:', uploadError.message);
        setMessage('Error al subir la imagen. Inténtalo de nuevo. (Error de carga)');
        setIsError(true);
        setLoading(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from('comment_images')
        .getPublicUrl(filePath);
      
      imageUrl = publicUrlData.publicUrl;
    }

    try {
      const { data, error } = await supabase
        .from('comments')
        .insert([
          { 
            author_name: authorName.trim(), 
            comment_text: commentText.trim(), 
            image_url: imageUrl,
            is_approved: false 
          }
        ]);

      if (error) {
        throw error;
      }

      setMessage('¡Comentario enviado! Será visible una vez que sea aprobado por el administrador.');
      setAuthorName('');
      setCommentText('');
      setImageFile(null);
      if (onCommentAdded) {
        onCommentAdded();
      }
    } catch (error) {
      console.error('Error al enviar comentario a la BD:', error.message);
      setMessage('Error al enviar el comentario. Inténtalo de nuevo más tarde. (Error de BD)');
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  if (!isSupabaseReady && !isError) {
    return <p className="text-center text-gray-600 mt-8">Conectando con el servidor de comentarios...</p>;
  }

  return (
    <div
      className="bg-gray-50 p-6 rounded-lg shadow-inner mt-8"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Tu testimonio se mostrará como opinión personal.</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="authorName" className="block text-gray-700 text-sm font-bold mb-2">
            Tu Nombre (o Alias):
          </label>
          <input
            type="text"
            id="authorName"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-red-500/50"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            disabled={loading}
          />
        </div>
        <div>
          <label htmlFor="commentText" className="block text-gray-700 text-sm font-bold mb-2">
            Tu Experiencia:
          </label>
          <textarea
            id="commentText"
            rows="5"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-red-500/50 resize-none"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            disabled={loading}
          ></textarea>
        </div>
        <div>
          <label htmlFor="imageUpload" className="block text-gray-700 text-sm font-bold mb-2">
            Adjuntar Captura de Pantalla (Opcional, máx. 5MB, JPG/PNG/GIF/WEBP):
          </label>
          <div className="flex items-center space-x-3">
            <input
              type="file"
              id="imageUpload"
              accept="image/jpeg,image/png,image/gif,image/webp"
              onChange={handleFileChange}
              className="hidden"
              disabled={loading}
            />
            <label
              htmlFor="imageUpload"
              className="cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg flex items-center space-x-2 transition-colors duration-300"
            >
              <ImageIcon className="w-5 h-5" />
              <span>{imageFile ? imageFile.name : 'Seleccionar archivo'}</span>
            </label>
            {imageFile && (
              <button
                type="button"
                onClick={() => setImageFile(null)}
                className="text-red-500 hover:text-red-700 text-sm font-semibold"
                disabled={loading}
              >
                Quitar
              </button>
            )}
          </div>
        </div>
        <motion.button
          type="submit"
          className={`w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ${loading ? 'opacity-50 cursor-not-allowed' : 'shadow-md hover:shadow-lg'}`}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
          disabled={loading}
        >
          {loading ? 'Enviando...' : 'Enviar Comentario'}
        </motion.button>
        {message && (
          <motion.p
            className={`mt-4 text-center ${isError ? 'text-red-600' : 'text-green-600'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {message}
          </motion.p>
        )}
        <label className="block text-gray-500 text-sm font-bold mb-2">
            ⚠️ Los comentarios expresados aquí son responsabilidad exclusiva de quienes los escriben y reflejan su opinión personal.
          </label>
      </form>
    </div>
  );
};

export default CommentForm;