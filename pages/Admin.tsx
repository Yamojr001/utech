import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { Program, BlogPost, ProgressUpdate } from '../types';
import { Trash2, Plus, LayoutDashboard, LogOut } from 'lucide-react';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'programs' | 'blogs' | 'progress'>('programs');

  // State for lists
  const [programs, setPrograms] = useState<Program[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [progress, setProgress] = useState<ProgressUpdate[]>([]);

  // State for forms
  const [newProgram, setNewProgram] = useState<Partial<Program>>({});
  const [newBlog, setNewBlog] = useState<Partial<BlogPost>>({});
  const [newProgress, setNewProgress] = useState<Partial<ProgressUpdate>>({});

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const loadData = () => {
    setPrograms(storage.getPrograms());
    setBlogs(storage.getBlogs());
    setProgress(storage.getProgress());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid Password (hint: admin123)');
    }
  };

  // --- Handlers ---

  const handleAddProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProgram.title || !newProgram.description) return;
    const p: Program = {
      id: Date.now().toString(),
      title: newProgram.title!,
      description: newProgram.description!,
      category: newProgram.category || 'General',
      image: newProgram.image
    };
    storage.addProgram(p);
    setNewProgram({});
    loadData();
  };

  const handleDeleteProgram = (id: string) => {
    if (window.confirm('Delete this program?')) {
      storage.deleteProgram(id);
      loadData();
    }
  };

  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlog.title || !newBlog.content) return;
    const b: BlogPost = {
      id: Date.now().toString(),
      title: newBlog.title!,
      excerpt: newBlog.excerpt || newBlog.content!.substring(0, 100) + '...',
      content: newBlog.content!,
      author: newBlog.author || 'Admin',
      date: new Date().toISOString(),
      image: newBlog.image
    };
    storage.addBlog(b);
    setNewBlog({});
    loadData();
  };

  const handleDeleteBlog = (id: string) => {
    if (window.confirm('Delete this post?')) {
      storage.deleteBlog(id);
      loadData();
    }
  };

  const handleAddProgress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProgress.title || !newProgress.metric) return;
    const p: ProgressUpdate = {
      id: Date.now().toString(),
      title: newProgress.title!,
      description: newProgress.description || '',
      metric: newProgress.metric!,
      date: newProgress.date || new Date().toISOString(),
      image: newProgress.image
    };
    storage.addProgress(p);
    setNewProgress({});
    loadData();
  };

  const handleDeleteProgress = (id: string) => {
    if (window.confirm('Delete this update?')) {
      storage.deleteProgress(id);
      loadData();
    }
  };


  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-full max-w-sm">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Admin Login</h2>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full p-3 border rounded mb-2"
          />
          <p className="text-sm text-gray-500 mb-4 text-center">Default Password: <strong>admin123</strong></p>
          <button className="w-full bg-blue-900 text-white p-3 rounded font-bold">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-900 flex items-center gap-2">
          <LayoutDashboard /> UTech Admin
        </h1>
        <button onClick={() => setIsAuthenticated(false)} className="text-red-500 flex items-center gap-1 text-sm font-bold">
          <LogOut size={16} /> Logout
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-800 text-white hidden md:block">
          <nav className="p-4 space-y-2">
            <button 
              onClick={() => setActiveTab('programs')} 
              className={`block w-full text-left p-3 rounded ${activeTab === 'programs' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
            >
              Programs
            </button>
            <button 
              onClick={() => setActiveTab('progress')} 
              className={`block w-full text-left p-3 rounded ${activeTab === 'progress' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
            >
              Progress Updates
            </button>
            <button 
              onClick={() => setActiveTab('blogs')} 
              className={`block w-full text-left p-3 rounded ${activeTab === 'blogs' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
            >
              Blog Posts
            </button>
          </nav>
        </aside>

        {/* Mobile Tab Select */}
        <div className="md:hidden p-4 bg-gray-200">
            <select 
              value={activeTab} 
              onChange={(e) => setActiveTab(e.target.value as any)}
              className="w-full p-2 rounded border"
            >
                <option value="programs">Programs</option>
                <option value="progress">Progress</option>
                <option value="blogs">Blogs</option>
            </select>
        </div>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          
          {/* --- PROGRAMS TAB --- */}
          {activeTab === 'programs' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Manage Programs</h2>
              
              {/* Add Form */}
              <div className="bg-white p-6 rounded shadow mb-8">
                <h3 className="text-lg font-semibold mb-4">Add New Program</h3>
                <form onSubmit={handleAddProgram} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    placeholder="Program Title" 
                    value={newProgram.title || ''} 
                    onChange={e => setNewProgram({...newProgram, title: e.target.value})} 
                    className="p-2 border rounded" required 
                  />
                  <input 
                    placeholder="Category (e.g. Tech, Agri)" 
                    value={newProgram.category || ''} 
                    onChange={e => setNewProgram({...newProgram, category: e.target.value})} 
                    className="p-2 border rounded" 
                  />
                  <textarea 
                    placeholder="Description" 
                    value={newProgram.description || ''} 
                    onChange={e => setNewProgram({...newProgram, description: e.target.value})} 
                    className="p-2 border rounded md:col-span-2" required rows={3}
                  />
                  <input 
                    placeholder="Image URL (optional)" 
                    value={newProgram.image || ''} 
                    onChange={e => setNewProgram({...newProgram, image: e.target.value})} 
                    className="p-2 border rounded md:col-span-2" 
                  />
                  <button className="bg-green-600 text-white p-2 rounded font-bold flex items-center justify-center gap-2 md:col-span-2 hover:bg-green-700">
                    <Plus size={18} /> Add Program
                  </button>
                </form>
              </div>

              {/* List */}
              <div className="grid grid-cols-1 gap-4">
                {programs.map(p => (
                  <div key={p.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">{p.title}</h4>
                      <span className="text-xs bg-gray-200 px-2 py-1 rounded">{p.category}</span>
                    </div>
                    <button onClick={() => handleDeleteProgram(p.id)} className="text-red-500 p-2 hover:bg-red-50 rounded">
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* --- PROGRESS TAB --- */}
          {activeTab === 'progress' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Manage Progress</h2>
               <div className="bg-white p-6 rounded shadow mb-8">
                <h3 className="text-lg font-semibold mb-4">Share Progress</h3>
                <form onSubmit={handleAddProgress} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    placeholder="Title (e.g. Award Won)" 
                    value={newProgress.title || ''} 
                    onChange={e => setNewProgress({...newProgress, title: e.target.value})} 
                    className="p-2 border rounded" required 
                  />
                  <input 
                    placeholder="Metric (e.g. 1M NGN)" 
                    value={newProgress.metric || ''} 
                    onChange={e => setNewProgress({...newProgress, metric: e.target.value})} 
                    className="p-2 border rounded" required
                  />
                  <textarea 
                    placeholder="Details" 
                    value={newProgress.description || ''} 
                    onChange={e => setNewProgress({...newProgress, description: e.target.value})} 
                    className="p-2 border rounded md:col-span-2" rows={3}
                  />
                  <input 
                    type="date"
                    value={newProgress.date ? newProgress.date.split('T')[0] : ''} 
                    onChange={e => setNewProgress({...newProgress, date: e.target.value})} 
                    className="p-2 border rounded" 
                  />
                  <input 
                    placeholder="Image URL" 
                    value={newProgress.image || ''} 
                    onChange={e => setNewProgress({...newProgress, image: e.target.value})} 
                    className="p-2 border rounded" 
                  />
                  <button className="bg-green-600 text-white p-2 rounded font-bold flex items-center justify-center gap-2 md:col-span-2 hover:bg-green-700">
                    <Plus size={18} /> Post Update
                  </button>
                </form>
              </div>

               <div className="grid grid-cols-1 gap-4">
                {progress.map(p => (
                  <div key={p.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">{p.title}</h4>
                      <div className="text-sm text-blue-600">{p.metric}</div>
                    </div>
                    <button onClick={() => handleDeleteProgress(p.id)} className="text-red-500 p-2 hover:bg-red-50 rounded">
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* --- BLOG TAB --- */}
          {activeTab === 'blogs' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Manage Blog</h2>
              <div className="bg-white p-6 rounded shadow mb-8">
                <h3 className="text-lg font-semibold mb-4">New Post</h3>
                <form onSubmit={handleAddBlog} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    placeholder="Title" 
                    value={newBlog.title || ''} 
                    onChange={e => setNewBlog({...newBlog, title: e.target.value})} 
                    className="p-2 border rounded md:col-span-2" required 
                  />
                  <input 
                    placeholder="Author" 
                    value={newBlog.author || ''} 
                    onChange={e => setNewBlog({...newBlog, author: e.target.value})} 
                    className="p-2 border rounded" 
                  />
                  <textarea 
                    placeholder="Content" 
                    value={newBlog.content || ''} 
                    onChange={e => setNewBlog({...newBlog, content: e.target.value})} 
                    className="p-2 border rounded md:col-span-2" required rows={5}
                  />
                  <input 
                    placeholder="Excerpt (optional)" 
                    value={newBlog.excerpt || ''} 
                    onChange={e => setNewBlog({...newBlog, excerpt: e.target.value})} 
                    className="p-2 border rounded md:col-span-2" 
                  />
                  <input 
                    placeholder="Image URL" 
                    value={newBlog.image || ''} 
                    onChange={e => setNewBlog({...newBlog, image: e.target.value})} 
                    className="p-2 border rounded md:col-span-2" 
                  />
                  <button className="bg-green-600 text-white p-2 rounded font-bold flex items-center justify-center gap-2 md:col-span-2 hover:bg-green-700">
                    <Plus size={18} /> Publish Post
                  </button>
                </form>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {blogs.map(b => (
                  <div key={b.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">{b.title}</h4>
                      <div className="text-xs text-gray-500">{new Date(b.date).toLocaleDateString()}</div>
                    </div>
                    <button onClick={() => handleDeleteBlog(b.id)} className="text-red-500 p-2 hover:bg-red-50 rounded">
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default Admin;