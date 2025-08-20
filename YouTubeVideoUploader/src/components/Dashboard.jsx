import React, { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { 
  Play, Users, Upload, CheckCircle, XCircle, Mail, Link, Youtube, 
  ArrowRight, Star, Shield, Zap, Clock, Bell, Search, Settings, 
  User, LogOut, Home, Video, UserPlus, BarChart3, Calendar,
  Edit3, Trash2, Eye, Download, Share2, MessageSquare, ChevronDown,
  Plus, Filter, MoreVertical, Activity, TrendingUp, FileVideo, X, UserCheck, UserX, AlertCircle
} from 'lucide-react';


const Dashboard = () => {
 
  const [userInfo1,setuserinfo1]=useState("");
  const [activeTab, setActiveTab] = useState('overview');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [userRole, setUserRole] = useState('creator'); // 'creator' or 'editor'
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteMessage, setInviteMessage] = useState('');
  const [isSendingInvite, setIsSendingInvite] = useState(false);
 const [pendingInvitations, setPendingInvitations] = useState([
    {
      id: 1,
      email: 'jane.editor@email.com',
      name: 'Jane Smith',
      sentAt: '2025-07-30T10:00:00Z'
    },
    {
      id: 2,
      email: 'mike.video@email.com',
      name: 'Mike Johnson',
      sentAt: '2025-07-28T14:30:00Z'
    }
  ]);

  // Mock data
// Get the token from localStorage
const token = localStorage.getItem('token');

// Check if token exists and decode it
let userData = null;
if (token) {
  const decoded = jwtDecode(token);

  userData = {
    name: decoded.name,
    email: decoded.email,
    avatar: decoded.picture, // or use a default avatar if not present
    channelName: 'Tech Tutorials Pro', // placeholder or fetch from backend
    subscribers: '245K', // placeholder
    totalVideos: 127, // placeholder
    pendingApprovals: 3, // placeholder
    activeEditors: 5 // placeholder
  };
}
   

const handleSendInvitation = async () => {
    if (!inviteEmail) return;
    setIsSendingInvite(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Add to pending invitations
    const newInvitation = {
      id: Date.now(),
      email: inviteEmail,
      name: inviteName,
      sentAt: new Date().toISOString()
    };
    
    setPendingInvitations(prev => [...prev, newInvitation]);
    setIsSendingInvite(false);
    setShowInviteModal(false);
    
    // Reset form
    setInviteEmail('');
    setInviteName('');
    setInviteMessage('');
  };

//   const userData = {
//     name: 'John Creator',
//     email: 'john@example.com',
//     avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
//     channelName: 'Tech Tutorials Pro',
//     subscribers: '245K',
//     totalVideos: 127,
//     pendingApprovals: 3,
//     activeEditors: 5
//   };

  const videos = [
    {
      id: 1,
      title: 'React Tutorial: Advanced Hooks',
      editor: 'Sarah Editor',
      status: 'pending',
      uploadDate: '2024-08-01',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop',
      duration: '15:32',
      size: '2.1 GB'
    },
    {
      id: 2,
      title: 'JavaScript ES6 Features Explained',
      editor: 'Mike Editor',
      status: 'approved',
      uploadDate: '2024-07-30',
      thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop',
      duration: '12:45',
      size: '1.8 GB'
    },
    {
      id: 3,
      title: 'CSS Grid vs Flexbox Comparison',
      editor: 'Lisa Editor',
      status: 'rejected',
      uploadDate: '2024-07-28',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
      duration: '18:20',
      size: '2.5 GB'
    }
  ];

  const editors = [
    {
      id: 1,
      name: 'Sarah Editor',
      email: 'sarah@editor.com',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      status: 'active',
      videosCompleted: 23,
      joinDate: '2024-06-15'
    },
    {
      id: 2,
      name: 'Mike Editor',
      email: 'mike@editor.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      status: 'active',
      videosCompleted: 18,
      joinDate: '2024-07-01'
    },
    {
      id: 3,
      name: 'Lisa Editor',
      email: 'lisa@editor.com',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      status: 'inactive',
      videosCompleted: 12,
      joinDate: '2024-05-20'
    }
  ];

  const notifications = [
    {
      id: 1,
      message: 'New video uploaded by Sarah Editor',
      time: '2 minutes ago',
      type: 'upload',
      read: false
    },
    {
      id: 2,
      message: 'Video "React Tutorial" was published successfully',
      time: '1 hour ago',
      type: 'success',
      read: false
    },
    {
      id: 3,
      message: 'Mike Editor requested access to edit permissions',
      time: '3 hours ago',
      type: 'request',
      read: true
    }
  ];

  const stats = [
    {
      title: 'Total Videos',
      value: '127',
      change: '+12%',
      icon: <Video className="w-6 h-6 text-blue-500" />,
      trend: 'up'
    },
    {
      title: 'Pending Reviews',
      value: '3',
      change: '-25%',
      icon: <Clock className="w-6 h-6 text-yellow-500" />,
      trend: 'down'
    },
    {
      title: 'Active Editors',
      value: '5',
      change: '+20%',
      icon: <Users className="w-6 h-6 text-green-500" />,
      trend: 'up'
    },
    {
      title: 'Channel Views',
      value: '2.4M',
      change: '+15%',
      icon: <TrendingUp className="w-6 h-6 text-purple-500" />,
      trend: 'up'
    }
  ];

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: <Home className="w-5 h-5" /> },
    { id: 'videos', label: 'Videos', icon: <Video className="w-5 h-5" /> },
    { id: 'editors', label: 'Editors', icon: <Users className="w-5 h-5" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> }
  ];

  const handleVideoAction = (videoId, action) => {
    console.log(`${action} video ${videoId}`);
    // Handle video actions (approve, reject, delete, etc.)
  };

  const StatusBadge = ({ status }) => {
    const statusStyles = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      approved: 'bg-green-100 text-green-800 border-green-200',
      rejected: 'bg-red-100 text-red-800 border-red-200',
      active: 'bg-green-100 text-green-800 border-green-200',
      inactive: 'bg-gray-100 text-gray-800 border-gray-200'
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusStyles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };



   return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Enhanced Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full opacity-50 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full opacity-40 animate-pulse delay-1000"></div>
      </div>

      <div className="flex h-screen relative z-10">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-xl border-r border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">CollabTube</h1>
                <p className="text-sm text-gray-500">Creator Dashboard</p>
              </div>
            </div>
          </div>

          <nav className="mt-6 px-4">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg mb-2 transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-red-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* <div className="absolute bottom-6 left-4 right-4">
            <div className="bg-gradient-to-r from-purple-50 to-red-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Upgrade to Pro</h3>
              <p className="text-sm text-gray-600 mb-3">Get unlimited editors and advanced analytics</p>
              <button className="w-full bg-gradient-to-r from-red-500 to-purple-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:from-red-600 hover:to-purple-700 transition-all duration-200">
                Upgrade Now
              </button>
            </div>
          </div> */}
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="bg-white shadow-sm border-b border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 capitalize">{activeTab}</h2>
                <p className="text-gray-600">Manage your YouTube collaboration workflow</p>
              </div>

              <div className="flex items-center space-x-4">
                {/* Search */}
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-64"
                  />
                </div>

                {/* Notifications */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Bell className="w-6 h-6" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                  </button>

                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                      <div className="p-4 border-b border-gray-200">
                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div key={notification.id} className={`p-4 border-b border-gray-100 hover:bg-gray-50 ${!notification.read ? 'bg-blue-50' : ''}`}>
                            <p className="text-sm text-gray-900">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <img
                      src={userData.avatar}
                      alt={userData.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">{userData.name}</p>
                      <p className="text-xs text-gray-500">{userData.channelName}</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>

                  {showProfileDropdown && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                      <div className="p-4 border-b border-gray-200">
                        <div className="flex items-center space-x-3">
                          <img
                            src={userData.avatar}
                            alt={userData.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <p className="font-semibold text-gray-900">{userData.name}</p>
                            <p className="text-sm text-gray-500">{userData.email}</p>
                            <p className="text-xs text-gray-400">{userData.channelName}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-2">
                        <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-gray-100 rounded-lg transition-colors">
                          <User className="w-4 h-4 text-gray-600" />
                          <span className="text-sm text-gray-700">Profile Settings</span>
                        </button>
                        <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-gray-100 rounded-lg transition-colors">
                          <Settings className="w-4 h-4 text-gray-600" />
                          <span className="text-sm text-gray-700">Account Settings</span>
                        </button>
                        <hr className="my-2" />
                        <button className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-gray-100 rounded-lg transition-colors text-red-600">
                          <LogOut className="w-4 h-4" />
                          <span className="text-sm">Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Content Area */}
          <main className="flex-1 overflow-y-auto p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                          <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                          <p className={`text-sm mt-2 flex items-center ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                            <TrendingUp className={`w-4 h-4 mr-1 ${stat.trend === 'down' ? 'rotate-180' : ''}`} />
                            {stat.change}
                          </p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          {stat.icon}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Videos</h3>
                    <div className="space-y-4">
                      {videos.slice(0, 3).map((video) => (
                        <div key={video.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-16 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 text-sm">{video.title}</p>
                            <p className="text-xs text-gray-500">by {video.editor}</p>
                          </div>
                          <StatusBadge status={video.status} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Editors</h3>
                    <div className="space-y-4">
                      {editors.filter(editor => editor.status === 'active').map((editor) => (
                        <div key={editor.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                          <img
                            src={editor.avatar}
                            alt={editor.name}
                            className="w-10 h-10 object-cover rounded-full"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 text-sm">{editor.name}</p>
                            <p className="text-xs text-gray-500">{editor.videosCompleted} videos completed</p>
                          </div>
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'videos' && (
              <div className="space-y-6">
                {/* Videos Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Video Management</h3>
                    <p className="text-gray-600">Review and manage uploaded videos</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-purple-600 text-white rounded-lg hover:from-red-600 hover:to-purple-700 transition-all">
                      <Plus className="w-4 h-4" />
                      <span>Invite Editor</span>
                    </button>
                  </div>
                </div>

                {/* Videos Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {videos.map((video) => (
                    <div key={video.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                      <div className="relative">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                          {video.duration}
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">{video.title}</h4>
                        <div className="flex items-center space-x-2 mb-3">
                          <img
                            src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=24&h=24&fit=crop&crop=face"
                            alt={video.editor}
                            className="w-6 h-6 rounded-full"
                          />
                          <span className="text-sm text-gray-600">{video.editor}</span>
                        </div>
                        <div className="flex items-center justify-between mb-4">
                          <StatusBadge status={video.status} />
                          <span className="text-xs text-gray-500">{video.size}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {video.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleVideoAction(video.id, 'approve')}
                                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleVideoAction(video.id, 'reject')}
                                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                              >
                                Reject
                              </button>
                            </>
                          )}
                          <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

             {/* {activeTab === 'editors' && (
              <div className="space-y-6">
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Editor Management</h3>
                    <p className="text-gray-600">Manage your video editors and their permissions</p>
                  </div>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-purple-600 text-white rounded-lg hover:from-red-600 hover:to-purple-700 transition-all">
                    <UserPlus className="w-4 h-4" />
                    <span>Invite New Editor</span>
                  </button>
                </div>

               
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Editor
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Videos
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Join Date
                          </th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {editors.map((editor) => (
                          <tr key={editor.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <img
                                  src={editor.avatar}
                                  alt={editor.name}
                                  className="w-10 h-10 rounded-full object-cover"
                                />
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">{editor.name}</div>
                                  <div className="text-sm text-gray-500">{editor.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <StatusBadge status={editor.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {editor.videosCompleted}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {new Date(editor.joinDate).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex items-center justify-end space-x-2">
                                <button className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded">
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button className="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}  */}

             {activeTab === 'editors' && (
          <div className="space-y-6">
            {/* Editors Header */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Editor Management</h3>
                <p className="text-gray-600">Manage your video editors and send signup invitations</p>
              </div>
              <button 
                onClick={() => setShowInviteModal(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-purple-600 text-white rounded-lg hover:from-red-600 hover:to-purple-700 transition-all transform hover:scale-105"
              >
                <Mail className="w-4 h-4" />
                <span>Send Invitation</span>
              </button>
            </div>

            {/* Invitation Modal */}
            {showInviteModal && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 transform transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900">Send Editor Invitation</h4>
                    <button 
                      onClick={() => setShowInviteModal(false)}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Editor's Email Address *
                        </label>
                        <input
                          type="email"
                          value={inviteEmail}
                          onChange={(e) => setInviteEmail(e.target.value)}
                          placeholder="editor@example.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Editor's Name (Optional)
                        </label>
                        <input
                          type="text"
                          value={inviteName}
                          onChange={(e) => setInviteName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Personal Message (Optional)
                        </label>
                        <textarea
                          value={inviteMessage}
                          onChange={(e) => setInviteMessage(e.target.value)}
                          placeholder="Join our video editing team..."
                          rows="3"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                    
                    <div className="flex space-x-3 mt-6">
                      <button
                        onClick={() => setShowInviteModal(false)}
                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSendInvitation}
                        disabled={isSendingInvite || !inviteEmail}
                        className="flex-1 px-4 py-2 bg-gradient-to-r from-red-500 to-purple-600 text-white rounded-lg hover:from-red-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSendingInvite ? 'Sending...' : 'Send Invitation'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Pending Invitations Section */}
            {pendingInvitations.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <div className="flex items-center mb-3">
                  <Clock className="w-5 h-5 text-yellow-600 mr-2" />
                  <h4 className="text-sm font-medium text-yellow-800">Pending Invitations ({pendingInvitations.length})</h4>
                </div>
                <div className="space-y-2">
                  {pendingInvitations.map((invitation) => (
                    <div key={invitation.id} className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{invitation.email}</p>
                        {invitation.name && (
                          <p className="text-xs text-gray-600">{invitation.name}</p>
                        )}
                        <p className="text-xs text-gray-500">
                          Sent {new Date(invitation.sentAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => resendInvitation(invitation.id)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                        >
                          Resend
                        </button>
                        <button
                          onClick={() => cancelInvitation(invitation.id)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium hover:bg-red-50 px-2 py-1 rounded transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Editors Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Editor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Videos
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Join Date
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {editors.map((editor) => (
                      <tr key={editor.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <img
                              src={editor.avatar}
                              alt={editor.name}
                              className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-200"
                            />
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{editor.name}</div>
                              <div className="text-sm text-gray-500">{editor.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <StatusBadge status={editor.status} />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                          {editor.videosCompleted}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(editor.joinDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end space-x-2">
                            <button className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-50 rounded-lg transition-colors">
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded-lg transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center">
                  <UserCheck className="w-8 h-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Active Editors</p>
                    <p className="text-2xl font-bold text-gray-900">{editors.filter(e => e.status === 'active').length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center">
                  <Clock className="w-8 h-8 text-yellow-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Pending Invites</p>
                    <p className="text-2xl font-bold text-gray-900">{pendingInvitations.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center">
                  <AlertCircle className="w-8 h-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Videos</p>
                    <p className="text-2xl font-bold text-gray-900">{editors.reduce((sum, e) => sum + e.videosCompleted, 0)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="text-center py-20">
                  <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics Coming Soon</h3>
                  <p className="text-gray-600">Detailed analytics and insights will be available here</p>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Account Settings</h3>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Channel Name
                        </label>
                        <input
                          type="text"
                          value={userData.channelName}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          value={userData.email}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={userData.name}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">Notification Settings</h4>
                        <p className="text-sm text-gray-500">Manage how you receive notifications</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center">
                          <input type="checkbox" className="rounded border-gray-300 text-purple-600 focus:ring-purple-500" defaultChecked />
                          <span className="ml-2 text-sm text-gray-700">Email notifications</span>
                        </label>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                      <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                        Cancel
                      </button>
                      <button className="px-6 py-2 bg-gradient-to-r from-red-500 to-purple-600 text-white rounded-lg hover:from-red-600 hover:to-purple-700 transition-all">
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default Dashboard
