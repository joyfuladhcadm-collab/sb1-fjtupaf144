import { useState, useEffect } from 'react';
import { Edit, Save, X, Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import { supabase, type SiteContent, type GalleryImage } from '../lib/supabase';

export function AdminPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [content, setContent] = useState<SiteContent[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ content_en: '', content_zh: '' });
  const [password, setPassword] = useState('');
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');

  const ADMIN_PASSWORD = 'joyful2024';

  useEffect(() => {
    if (isAuthenticated) {
      fetchContent();
      fetchImages();
    }
  }, [isAuthenticated]);

  async function fetchContent() {
    const { data } = await supabase.from('site_content').select('*').order('section_key');
    if (data) setContent(data);
  }

  async function fetchImages() {
    const { data } = await supabase.from('gallery_images').select('*').order('display_order');
    if (data) setImages(data);
  }

  async function handleLogin() {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPassword('');
    } else {
      alert('Incorrect password');
    }
  }

  function startEditing(item: SiteContent) {
    setEditingId(item.id);
    setEditForm({ content_en: item.content_en, content_zh: item.content_zh });
  }

  async function saveEdit() {
    if (!editingId) return;

    const { error } = await supabase
      .from('site_content')
      .update(editForm)
      .eq('id', editingId);

    if (!error) {
      fetchContent();
      setEditingId(null);
    }
  }

  async function addImage() {
    if (!newImageUrl.trim()) return;

    const { error } = await supabase.from('gallery_images').insert({
      image_url: newImageUrl,
      title_en: 'New Image',
      title_zh: '新图片',
      alt_text_en: 'Gallery image',
      alt_text_zh: '画廊图片',
      display_order: images.length
    });

    if (!error) {
      fetchImages();
      setNewImageUrl('');
    }
  }

  async function deleteImage(id: string) {
    if (!confirm('Are you sure you want to delete this image?')) return;

    const { error } = await supabase.from('gallery_images').delete().eq('id', id);

    if (!error) {
      fetchImages();
    }
  }

  async function toggleImageVisibility(id: string, currentState: boolean) {
    const { error } = await supabase
      .from('gallery_images')
      .update({ is_active: !currentState })
      .eq('id', id);

    if (!error) {
      fetchImages();
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 p-4 bg-gray-800 text-white rounded-full shadow-lg hover:bg-gray-700 transition-colors z-50"
        aria-label="Open admin panel"
      >
        <Edit className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Admin Panel</h2>
          <button
            onClick={() => {
              setIsOpen(false);
              setIsAuthenticated(false);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!isAuthenticated ? (
            <div className="max-w-sm mx-auto">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent mb-4"
                placeholder="Enter password"
              />
              <button
                onClick={handleLogin}
                className="w-full px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Login
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Content</h3>
                <div className="space-y-4">
                  {content.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{item.section_key}</h4>
                        {editingId === item.id ? (
                          <div className="flex space-x-2">
                            <button
                              onClick={saveEdit}
                              className="p-2 bg-emerald-600 text-white rounded hover:bg-emerald-700"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="p-2 bg-gray-600 text-white rounded hover:bg-gray-700"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEditing(item)}
                            className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {editingId === item.id ? (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              English
                            </label>
                            <textarea
                              value={editForm.content_en}
                              onChange={(e) =>
                                setEditForm({ ...editForm, content_en: e.target.value })
                              }
                              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
                              rows={3}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Chinese
                            </label>
                            <textarea
                              value={editForm.content_zh}
                              onChange={(e) =>
                                setEditForm({ ...editForm, content_zh: e.target.value })
                              }
                              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
                              rows={3}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2 text-sm text-gray-600">
                          <p>
                            <strong>EN:</strong> {item.content_en.substring(0, 100)}...
                          </p>
                          <p>
                            <strong>ZH:</strong> {item.content_zh.substring(0, 100)}...
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Gallery Images</h3>
                <div className="mb-4 flex space-x-2">
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Image URL (e.g., from Pexels)"
                    className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    onClick={addImage}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {images.map((image) => (
                    <div
                      key={image.id}
                      className="border rounded-lg p-2 flex items-center space-x-2"
                    >
                      <img
                        src={image.image_url}
                        alt={image.alt_text_en}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{image.title_en}</p>
                      </div>
                      <div className="flex space-x-1">
                        <button
                          onClick={() => toggleImageVisibility(image.id, image.is_active)}
                          className="p-2 hover:bg-gray-100 rounded"
                        >
                          {image.is_active ? (
                            <Eye className="w-4 h-4 text-green-600" />
                          ) : (
                            <EyeOff className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                        <button
                          onClick={() => deleteImage(image.id)}
                          className="p-2 hover:bg-red-100 rounded"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
