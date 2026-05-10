import { useState, useEffect } from 'react';

const ADMIN_PASSWORD = 'Dhanvika@2024';

export default function AdminGalleryPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ title: '', category: '', imageUrl: '' });
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    try {
      const storedAuth = sessionStorage.getItem('gallery_admin_auth');
      if (storedAuth === 'true') setIsAuthenticated(true);
      const storedItems = localStorage.getItem('dhanvika_gallery_items');
      if (storedItems) setItems(JSON.parse(storedItems));
    } catch (err) {
      console.error('Storage error', err);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('gallery_admin_auth', 'true');
      setError('');
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('gallery_admin_auth');
    setPassword('');
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.title || !newItem.imageUrl) return;

    const item = {
      id: `admin-${Date.now()}`,
      title: newItem.title,
      category: newItem.category || 'Custom Print',
      image: newItem.imageUrl,
      colSpan: 'col-span-1',
    };

    const updatedItems = [item, ...items];
    setItems(updatedItems);
    localStorage.setItem('dhanvika_gallery_items', JSON.stringify(updatedItems));
    setNewItem({ title: '', category: '', imageUrl: '' });
    setSuccessMsg('Photo published to gallery!');
    setTimeout(() => setSuccessMsg(''), 3000);
    window.dispatchEvent(new Event('storage'));
  };

  const handleDeleteItem = (id) => {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
    localStorage.setItem('dhanvika_gallery_items', JSON.stringify(updatedItems));
    window.dispatchEvent(new Event('storage'));
  };

  if (!isAuthenticated) {
    return (
      <section id="admin-panel" className="w-full bg-[#0a0a0a] border-t border-[#1a1a1a] py-24 px-6">
        <div className="max-w-md mx-auto bg-[#111] p-8 rounded-2xl border border-[#222] shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#7A00E6]/20 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9B33F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Gallery Admin</h2>
              <p className="text-xs text-gray-500">Restricted access — owners only</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Admin Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-black border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7A00E6] transition-colors"
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-[#7A00E6] hover:bg-[#9B33F5] text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section id="admin-panel" className="w-full bg-[#0a0a0a] border-t border-[#1a1a1a] py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white">Gallery Manager</h2>
            <p className="text-gray-400 text-sm mt-1">Add, preview, or remove photos from your portfolio gallery.</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white bg-[#1a1a1a] px-4 py-2 rounded-lg transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Logout
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Add New Photo */}
          <div className="bg-[#111] p-6 rounded-2xl border border-[#222]">
            <h3 className="text-lg font-semibold text-white mb-6">Add New Photo</h3>
            <form onSubmit={handleAddItem} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  placeholder="e.g. Iron Man Helmet"
                  className="w-full bg-black border border-[#333] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#7A00E6] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Category</label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="w-full bg-black border border-[#333] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#7A00E6] transition-colors"
                >
                  <option value="">Select a category</option>
                  <option value="Custom Nameplates">Custom Nameplates</option>
                  <option value="3D Statues & Figurines">3D Statues & Figurines</option>
                  <option value="Personalized Lamps">Personalized Lamps</option>
                  <option value="Industrial Prototyping">Industrial Prototyping</option>
                  <option value="Custom Lithophanes">Custom Lithophanes</option>
                  <option value="Custom Print">Custom Print</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Image URL *</label>
                <input
                  type="url"
                  required
                  value={newItem.imageUrl}
                  onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
                  placeholder="https://i.imgur.com/yourimage.jpg"
                  className="w-full bg-black border border-[#333] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#7A00E6] transition-colors"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Upload your photo to <a href="https://imgur.com" target="_blank" rel="noopener noreferrer" className="text-[#9B33F5] underline">imgur.com</a> → right-click the image → "Copy image address" → paste here.
                </p>
              </div>

              {/* Preview */}
              {newItem.imageUrl && (
                <div className="rounded-xl overflow-hidden border border-[#333] h-40 bg-black">
                  <img src={newItem.imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </div>
              )}

              {successMsg && <p className="text-green-400 text-sm font-medium">{successMsg}</p>}

              <button
                type="submit"
                className="w-full bg-[#7A00E6] hover:bg-[#9B33F5] text-white font-semibold py-3 rounded-lg transition-colors mt-2"
              >
                Publish to Gallery
              </button>
            </form>
          </div>

          {/* Manage Existing Photos */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Your Uploaded Photos ({items.length})</h3>
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 border border-dashed border-[#333] rounded-2xl text-gray-500 text-sm">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-2 opacity-40">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
                No custom photos yet. Add one on the left!
              </div>
            ) : (
              <div className="flex flex-col gap-3 max-h-[480px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 bg-[#111] border border-[#222] p-3 rounded-xl">
                    <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg bg-black flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium truncate">{item.title}</h4>
                      <p className="text-xs text-[#9B33F5] truncate">{item.category}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="text-red-500 hover:text-red-400 p-2 flex-shrink-0 transition-colors"
                      aria-label="Delete photo"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18"/>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
