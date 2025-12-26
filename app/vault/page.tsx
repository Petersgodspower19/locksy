"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Shield, Lock, Eye, EyeOff, Plus, Search, Copy, Check, 
  LogOut, Key, Globe, Mail, FileText, X, Edit2, Trash2,
  AlertCircle, User, Calendar, MoreVertical
} from 'lucide-react';
import Link from 'next/link';
import { Credential, getCredentials, addCredential, updateCredential, deleteCredential } from '../lib/user';
import Swal from 'sweetalert2';

// interface Credential {
//   id: string;
//   website: string;
//   username: string;
//   email: string;
//   password: string;
//   notes: string;
//   createdAt: string;
//   lastModified: string;
// }

export default function VaultDashboard() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);
  const [copiedField, setCopiedField] = useState('');
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [credentials, setCredentials] = useState<Credential[]>([]);

  // Demo credentials
  // const [credentials, setCredentials] = useState<Credential[]>([
  //   {
  //     id: '1',
  //     website: 'github.com',
  //     username: 'johndoe',
  //     email: 'john.doe@email.com',
  //     password: 'SecurePass123!',
  //     notes: 'Personal GitHub account for open source projects',
  //     createdAt: '2024-01-15',
  //     lastModified: '2024-12-20'
  //   },
  //   {
  //     id: '2',
  //     website: 'gmail.com',
  //     username: 'johndoe',
  //     email: 'john.doe@gmail.com',
  //     password: 'Gmail@2024#Secure',
  //     notes: 'Primary email account',
  //     createdAt: '2024-02-10',
  //     lastModified: '2024-12-18'
  //   },
  //   {
  //     id: '3',
  //     website: 'netflix.com',
  //     username: 'john.doe',
  //     email: 'john.doe@email.com',
  //     password: 'Netflix$Pass2024',
  //     notes: 'Family plan subscription - Premium 4K',
  //     createdAt: '2024-03-05',
  //     lastModified: '2024-12-15'
  //   }
  // ]);

  const [newCredential, setNewCredential] = useState({
    website: '',
    username: '',
    email: '',
    password: '',
    notes: ''
  });

   useEffect(() => {
    setCredentials(getCredentials());
  }, []);

//   useEffect(() => {
//   const unlocked = localStorage.getItem('vaultUnlocked');
//   if (!unlocked) router.push('/login');
// }, []);


  const filteredCredentials = credentials.filter(cred =>
    cred.website.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cred.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cred.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const togglePasswordVisibility = (id: string) => {
    setShowPasswords(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const lockVault = () => {
  // Clear sensitive data
  setCredentials([]);
  setShowPasswords({});
  setSelectedCredential(null);

  // Optionally clear any local storage/session
  localStorage.removeItem('vaultUnlocked'); // if you track session
  router.push('/'); // redirect to login page
};



// ... inside VaultDashboard

// Add Credential
const handleAddCredential = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const credential = addCredential(newCredential);
    setCredentials(getCredentials());
    setNewCredential({ website: '', username: '', email: '', password: '', notes: '' });
    setShowAddModal(false);
    Swal.fire({
      icon: 'success',
      title: 'Password Added',
      text: `${credential.website} has been added successfully!`,
      timer: 2000,
      showConfirmButton: false,
    });
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: (error as Error).message,
    });
  }
};

// Edit Credential
const handleEditCredential = async (updates: Partial<Omit<Credential, 'id' | 'createdAt'>>) => {
  if (!selectedCredential) return;
  const confirm = await Swal.fire({
    title: 'Edit Credential',
    text: `Are you sure you want to edit ${selectedCredential.website}?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, edit it!',
    cancelButtonText: 'Cancel',
  });
  if (!confirm.isConfirmed) return;

  try {
    const updated = updateCredential(selectedCredential.id, updates);
    setCredentials(getCredentials());
    setSelectedCredential(updated);
    Swal.fire({
      icon: 'success',
      title: 'Updated!',
      text: `${updated.website} has been updated.`,
      timer: 2000,
      showConfirmButton: false,
    });
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: (error as Error).message,
    });
  }
};

// Delete Credential
const handleDeleteCredential = async () => {
  if (!selectedCredential) return;
  const confirm = await Swal.fire({
    title: 'Delete Credential',
    text: `Are you sure you want to delete ${selectedCredential.website}?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel',
  });
  if (!confirm.isConfirmed) return;

  try {
    deleteCredential(selectedCredential.id);
    setCredentials(getCredentials());
    setShowDetailModal(false);
    Swal.fire({
      icon: 'success',
      title: 'Deleted!',
      text: `${selectedCredential.website} has been deleted.`,
      timer: 2000,
      showConfirmButton: false,
    });
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: (error as Error).message,
    });
  }
};


  const handleViewDetails = (credential: Credential) => {
    setSelectedCredential(credential);
    setShowDetailModal(true);
  };

  const generatePassword = () => {
    const length = 16;
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    let password = '';
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    for (let i = 0; i < length; i++) {
      password += charset[array[i] % charset.length];
    }
    setNewCredential({ ...newCredential, password });
  };

  const getWebsiteIcon = (website: string) => {
    const domain = website.toLowerCase();
    if (domain.includes('github')) return '🐙';
    if (domain.includes('gmail') || domain.includes('google')) return '📧';
    if (domain.includes('netflix')) return '🎬';
    if (domain.includes('facebook')) return '📘';
    if (domain.includes('twitter')) return '🐦';
    if (domain.includes('linkedin')) return '💼';
    return '🌐';
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/25">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Locksy
                </h1>
                <p className="text-xs text-gray-500">Password Vault</p>
              </div>
            </div>

            <button
  onClick={lockVault}
  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
>
  <LogOut className="w-4 h-4" />
  <span className="hidden sm:inline text-sm font-medium">Lock Vault</span>
</button>

          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats & Search Bar */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Passwords</h2>
              <p className="text-gray-600">Manage and secure your credentials</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105"
            >
              <Plus className="w-5 h-5" />
              Add Password
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by website, username, or email..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Passwords</p>
                <p className="text-3xl font-bold text-gray-900">{credentials.length}</p>
              </div>
              <div className="p-3 bg-indigo-100 rounded-xl">
                <Lock className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Strong Passwords</p>
                <p className="text-3xl font-bold text-green-600">{credentials.length}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Last Updated</p>
                <p className="text-lg font-bold text-gray-900">Today</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-xl">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCredentials.map((credential) => (
            <div
              key={credential.id}
              onClick={() => handleViewDetails(credential)}
              className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{getWebsiteIcon(credential.website)}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {credential.website}
                    </h3>
                    <p className="text-sm text-gray-500">{credential.username}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Password</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono">
                      {showPasswords[credential.id] ? credential.password : '••••••••'}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePasswordVisibility(credential.id);
                      }}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      {showPasswords[credential.id] ? (
                        <EyeOff className="w-4 h-4 text-gray-400" />
                      ) : (
                        <Eye className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400">
                  Updated {new Date(credential.lastModified).toLocaleDateString()}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy(credential.password, credential.id);
                  }}
                  className="p-2 hover:bg-indigo-50 rounded-lg transition-all group"
                >
                  {copiedField === credential.id ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-400 group-hover:text-indigo-600" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredCredentials.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No passwords found</h3>
            <p className="text-gray-500">Try adjusting your search or add a new password</p>
          </div>
        )}
      </div>

      {/* Add Password Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl">
                  <Plus className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Add New Password</h2>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleAddCredential} className="p-6 space-y-5">
              {/* Website */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Website/App *
                </label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={newCredential.website}
                    onChange={(e) => setNewCredential({ ...newCredential, website: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    placeholder="example.com"
                    required
                  />
                </div>
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Username *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={newCredential.username}
                    onChange={(e) => setNewCredential({ ...newCredential, username: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    placeholder="your_username"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={newCredential.email}
                    onChange={(e) => setNewCredential({ ...newCredential, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Password *
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={newCredential.password}
                      onChange={(e) => setNewCredential({ ...newCredential, password: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                      placeholder="Enter or generate password"
                      required
                    />
                  </div>
                  <button
                    type="button"
                    onClick={generatePassword}
                    className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all shadow-lg"
                    title="Generate secure password"
                  >
                    <Key className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Notes (Optional)
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <textarea
                    value={newCredential.notes}
                    onChange={(e) => setNewCredential({ ...newCredential, notes: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                    placeholder="Add any additional notes..."
                    rows={3}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all shadow-lg"
                >
                  Add Password
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedCredential && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{getWebsiteIcon(selectedCredential.website)}</div>
                  <div>
                    <h2 className="text-2xl font-bold">{selectedCredential.website}</h2>
                    <p className="text-indigo-100 text-sm">{selectedCredential.username}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {/* Username */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex-1">
                  <p className="text-xs text-gray-500 mb-1">Username</p>
                  <p className="font-semibold text-gray-900">{selectedCredential.username}</p>
                </div>
                <button
                  onClick={() => handleCopy(selectedCredential.username, 'detail-username')}
                  className="p-2 hover:bg-white rounded-lg transition-all"
                >
                  {copiedField === 'detail-username' ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <Copy className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              </div>

              {/* Email */}
              {selectedCredential.email && (
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 mb-1">Email</p>
                    <p className="font-semibold text-gray-900">{selectedCredential.email}</p>
                  </div>
                  <button
                    onClick={() => handleCopy(selectedCredential.email, 'detail-email')}
                    className="p-2 hover:bg-white rounded-lg transition-all"
                  >
                    {copiedField === 'detail-email' ? (
                      <Check className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
              )}

              {/* Password */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex-1">
                  <p className="text-xs text-gray-500 mb-1">Password</p>
                  <p className="font-mono text-gray-900">
                    {showPasswords[`detail-${selectedCredential.id}`] 
                      ? selectedCredential.password 
                      : '••••••••••••'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => togglePasswordVisibility(`detail-${selectedCredential.id}`)}
                    className="p-2 hover:bg-white rounded-lg transition-all"
                  >
                    {showPasswords[`detail-${selectedCredential.id}`] ? (
                      <EyeOff className="w-5 h-5 text-gray-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={() => handleCopy(selectedCredential.password, 'detail-password')}
                    className="p-2 hover:bg-white rounded-lg transition-all"
                  >
                    {copiedField === 'detail-password' ? (
                      <Check className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Notes */}
              {selectedCredential.notes && (
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-2">Notes</p>
                  <p className="text-sm text-gray-700 leading-relaxed">{selectedCredential.notes}</p>
                </div>
              )}

              {/* Metadata */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200 text-xs text-gray-500">
                <span>Created: {new Date(selectedCredential.createdAt).toLocaleDateString()}</span>
                <span>Modified: {new Date(selectedCredential.lastModified).toLocaleDateString()}</span>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                onClick={() => {
                  const newUsername = prompt('Enter new username:', selectedCredential.username);
                  if (!newUsername) return;
                  handleEditCredential({ username: newUsername });
                }}
                className="flex-1 py-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={handleDeleteCredential}
                className="flex-1 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}