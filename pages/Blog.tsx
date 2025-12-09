import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { storage } from '../services/storage';
import { BlogPost } from '../types';
import { Calendar, User } from 'lucide-react';

const Blog = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    setBlogs(storage.getBlogs());
  }, []);

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="bg-blue-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Latest News & Updates</h1>
          <p className="text-gray-600">Stories from UTech Skills Concept Hub.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {blogs.map((post) => (
            <article key={post.id} className="flex flex-col bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-64 overflow-hidden">
                <img  
                  src={post.image}
                  alt={post.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(post.date).toLocaleDateString()}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                </div>
                <Link to={`/blog/${post.id}`}>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4 leading-tight hover:text-blue-700 cursor-pointer">{post.title}</h2>
                </Link>
                <p className="text-gray-600 mb-6 flex-1">{post.excerpt}</p>
                <div className="mt-auto">
                   <Link to={`/blog/${post.id}`} className="text-blue-600 font-bold hover:underline inline-block">Read Full Story</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;