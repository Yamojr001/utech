import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storage } from '../services/storage';
import { BlogPost } from '../types';
import { Calendar, User, ArrowLeft } from 'lucide-react';

const BlogPostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const foundPost = storage.getBlog(id);
      setPost(foundPost);
    }
    setIsLoading(false);
  }, [id]);

  if (isLoading) {
     return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Post not found</h2>
        <Link to="/blog" className="text-blue-600 hover:underline flex items-center gap-2">
            <ArrowLeft size={16} /> Return to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Hero Header */}
      <div className="relative h-64 md:h-96 bg-gray-900">
        <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col justify-end pb-12">
            <div className="container mx-auto px-4">
                <Link to="/blog" className="text-gray-300 hover:text-white flex items-center gap-2 mb-6 transition-colors w-fit">
                    <ArrowLeft size={20} /> Back to News
                </Link>
                <div className="max-w-4xl">
                    <div className="flex items-center text-blue-300 mb-4 space-x-4 text-sm font-semibold">
                         <span className="flex items-center gap-1 bg-blue-900/50 px-3 py-1 rounded-full"><Calendar size={14} /> {new Date(post.date).toLocaleDateString()}</span>
                         <span className="flex items-center gap-1 bg-blue-900/50 px-3 py-1 rounded-full"><User size={14} /> {post.author}</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight shadow-sm">{post.title}</h1>
                </div>
            </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 mt-12 max-w-4xl">
        <div className="bg-white">
            <div className="text-lg text-gray-800 leading-8 whitespace-pre-wrap">
                {post.content}
            </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-100">
            <Link to="/blog" className="inline-flex items-center gap-2 text-blue-700 font-bold hover:underline">
                <ArrowLeft size={18} /> Read More Stories
            </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogPostDetail;