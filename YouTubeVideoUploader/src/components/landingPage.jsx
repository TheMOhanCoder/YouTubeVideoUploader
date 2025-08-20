import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { Play, Users, Upload, CheckCircle, XCircle, Mail, Link, Youtube, ArrowRight, Star, Shield, Zap, Clock, Eye, EyeOff, User } from 'lucide-react';



const landingPage = () => {


    const navigate = useNavigate();

  const handleLoginRedirect = () => {
    navigate('/login'); // 👈 redirects to Login.jsx page
  };


  const [isVisible, setIsVisible] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loginType, setLoginType] = useState('creator');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', formData, loginType);
  };

  const features = [
    {
      icon: <Youtube className="w-8 h-8 text-red-500" />,
      title: "Google/YouTube Auth",
      description: "Secure login with your existing YouTube credentials"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-500" />,
      title: "Invite Editors",
      description: "Send collaboration invites via email or direct links"
    },
    {
      icon: <Upload className="w-8 h-8 text-green-500" />,
      title: "Video Upload",
      description: "Editors upload videos directly to the platform"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-purple-500" />,
      title: "Approve & Publish",
      description: "Review, approve, and auto-publish to your channel"
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Channel Owner Login",
      description: "Sign in securely with your Google/YouTube account",
      icon: <Youtube className="w-6 h-6" />
    },
    {
      step: "02", 
      title: "Invite Your Editor",
      description: "Send collaboration links via WhatsApp or email",
      icon: <Mail className="w-6 h-6" />
    },
    {
      step: "03",
      title: "Editor Uploads",
      description: "Your editor logs in and uploads video content",
      icon: <Upload className="w-6 h-6" />
    },
    {
      step: "04",
      title: "Review & Approve",
      description: "Get notified, review content, and approve for publishing",
      icon: <CheckCircle className="w-6 h-6" />
    }
  ];



//   if (showLogin) {
//     return (
//       <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//         {/* Enhanced Animated Background */}
//         <div className="absolute inset-0 overflow-hidden">
//           {/* Floating Orbs */}
//           <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
//           <div className="absolute top-40 right-40 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
//           <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-red-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-pulse delay-2000"></div>
          
//           {/* Animated Grid */}
//           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform skew-y-12 animate-pulse"></div>
          
//           {/* Moving Shapes */}
//           <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-white/20 rounded-full animate-ping"></div>
//           <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-purple-400/30 rounded-full animate-ping delay-1000"></div>
//           <div className="absolute bottom-1/4 left-3/4 w-3 h-3 bg-red-400/20 rounded-full animate-ping delay-2000"></div>
          
//           {/* Gradient Mesh */}
//           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
//         </div>

//         {/* Login Container */}
//         <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
//           <div className="w-full max-w-md">
//             {/* Back Button */}
//             <button 
//               onClick={() => setShowLogin(false)}
//               className="mb-8 flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group"
//             >
//               <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
//               <span>Back to Home</span>
//             </button>

//             {/* Login Card */}
//             <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
//               {/* Logo */}
//               <div className="text-center mb-8">
//                 <div className="inline-flex items-center space-x-3 mb-4">
                 
//                 </div>
//                 <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
//                 <p className="text-gray-400">Sign in to continue your collaboration journey</p>
//               </div>

//               {/* Login Type Toggle */}
//               <div className="flex bg-white/5 rounded-xl p-1 mb-8">
//                 <button
//                   onClick={() => setLoginType('creator')}
//                   className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
//                     loginType === 'creator' 
//                       ? 'bg-gradient-to-r from-red-500 to-purple-600 text-white shadow-lg' 
//                       : 'text-gray-400 hover:text-white'
//                   }`}
//                 >
//                   Channel Owner
//                 </button>
//                 <button
//                   onClick={() => setLoginType('editor')}
//                   className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
//                     loginType === 'editor' 
//                       ? 'bg-gradient-to-r from-red-500 to-purple-600 text-white shadow-lg' 
//                       : 'text-gray-400 hover:text-white'
//                   }`}
//                 >
//                   Editor
//                 </button>
//               </div>

//               {/* Google Login Button */}
//               {loginType === 'creator' && (
//                 <button onClick={() => login()} className="w-full bg-white hover:bg-gray-100 text-gray-900 font-semibold py-4 px-6 rounded-xl mb-6 flex items-center justify-center space-x-3 transition-all duration-200 transform hover:scale-105 shadow-lg">
//                   <svg className="w-5 h-5" viewBox="0 0 24 24">
//                     <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                     <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                     <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                     <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//                   </svg>
//                   <span>Continue with Google</span>
//                 </button>
//               )}

//               {/* Divider */}
//               {loginType === 'creator' && (
//                 <div className="flex items-center mb-6">
//                   <div className="flex-1 border-t border-white/20"></div>
//                   <span className="px-4 text-gray-400 text-sm">or</span>
//                   <div className="flex-1 border-t border-white/20"></div>
//                 </div>
//               )}

//               {/* Login Form */}
//               <form onSubmit={handleLogin} className="space-y-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
//                     placeholder="Enter your email"
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Password
//                   </label>
//                   <div className="relative">
//                     <input
//                       type={showPassword ? 'text' : 'password'}
//                       name="password"
//                       value={formData.password}
//                       onChange={handleInputChange}
//                       className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
//                       placeholder="Enter your password"
//                       required
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
//                     >
//                       {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                     </button>
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <label className="flex items-center space-x-2 cursor-pointer">
//                     <input
//                       type="checkbox"
//                       name="rememberMe"
//                       checked={formData.rememberMe}
//                       onChange={handleInputChange}
//                       className="w-4 h-4 text-purple-600 bg-white/10 border-white/20 rounded focus:ring-purple-500 focus:ring-2"
//                     />
//                     <span className="text-sm text-gray-300">Remember me</span>
//                   </label>
//                   <a href="#" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
//                     Forgot password?
//                   </a>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-gradient-to-r from-red-500 to-purple-600 hover:from-red-600 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
//                 >
//                   Sign In as {loginType === 'creator' ? 'Channel Owner' : 'Editor'}
//                 </button>
//               </form>

//               {/* Sign Up Link */}
//               <div className="text-center mt-8">
//                 <p className="text-gray-400">
//                   Don't have an account?{' '}
//                   <a href="#" className="text-purple-400 hover:text-purple-300 font-medium transition-colors">
//                     Sign up here
//                   </a>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden relative">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large Floating Orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-red-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-pulse delay-500"></div>
        
        {/* Medium Orbs */}
        <div className="absolute top-20 left-1/3 w-64 h-64 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-pulse delay-2000"></div>
        <div className="absolute bottom-32 right-1/4 w-72 h-72 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-3000"></div>
        
        {/* Small Floating Particles */}
        <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-white/20 rounded-full animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-8 h-8 bg-purple-400/30 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-1/4 left-3/4 w-4 h-4 bg-red-400/20 rounded-full animate-ping delay-2000"></div>
        <div className="absolute top-1/2 right-1/3 w-5 h-5 bg-blue-400/25 rounded-full animate-ping delay-3000"></div>
        
        {/* Animated Grid Lines */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent transform translate-y-20 animate-pulse"></div>
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent transform translate-y-40 animate-pulse delay-1000"></div>
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/15 to-transparent transform translate-y-60 animate-pulse delay-2000"></div>
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center p-6 lg:px-12">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Play className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            CollabTube
          </span>
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#features" className="hover:text-purple-300 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-purple-300 transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-purple-300 transition-colors">Pricing</a>
        </div>
        <button 
         onClick={handleLoginRedirect}
          className="bg-gradient-to-r from-red-500 to-purple-600 px-6 py-2 rounded-full hover:from-red-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 font-semibold"
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 text-center px-6 lg:px-12 py-20">
        <div className={`max-w-4xl mx-auto transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-red-200 bg-clip-text text-transparent leading-tight">
            Streamline Your
            <br />
            <span className="bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
              YouTube Workflow
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Collaborate seamlessly with your video editors. Invite, review, approve, and publish—all in one powerful platform designed for YouTube creators.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => setShowLogin(true)}
              className="group bg-gradient-to-r from-red-500 to-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:from-red-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 flex items-center space-x-2 shadow-2xl"
            >
              <Youtube className="w-5 h-5" />
              <span>Connect Your Channel</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-purple-400 px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-400 hover:bg-opacity-10 transition-all duration-200 flex items-center space-x-2">
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 lg:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A complete solution for YouTube collaboration that saves time and ensures quality control
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-purple-400/50 transform hover:scale-105 transition-all duration-300">
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 px-6 lg:px-12 py-20 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Get started in minutes with our simple 4-step process
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-purple-500 to-red-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="text-purple-400 group-hover:text-white transition-colors">
                        {step.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-purple-500/20 to-red-500/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                <div className="bg-black/40 rounded-2xl p-6 mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Youtube className="w-6 h-6 text-red-500" />
                      <div className="h-4 bg-gray-600 rounded w-32"></div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-6 h-6 text-blue-500" />
                      <div className="h-4 bg-gray-600 rounded w-24"></div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Upload className="w-6 h-6 text-green-500" />
                      <div className="h-4 bg-gray-600 rounded w-40"></div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-purple-500" />
                      <div className="h-4 bg-gray-600 rounded w-28"></div>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center space-x-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Video Published Successfully!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative z-10 px-6 lg:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Why Choose CollabTube?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: <Zap className="w-6 h-6 text-yellow-500" />, title: "Lightning Fast", desc: "Upload and approve videos in minutes, not hours" },
                  { icon: <Shield className="w-6 h-6 text-green-500" />, title: "Secure & Safe", desc: "Bank-level security with Google OAuth integration" },
                  { icon: <Clock className="w-6 h-6 text-blue-500" />, title: "Save Time", desc: "Automate your workflow and focus on content creation" },
                  { icon: <Star className="w-6 h-6 text-purple-500" />, title: "Quality Control", desc: "Review every video before it goes live on your channel" }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-2">{benefit.title}</h3>
                      <p className="text-gray-400 text-sm">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/10 to-red-500/10 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
              <h3 className="text-2xl font-bold mb-6 text-white">Ready to Get Started?</h3>
              <p className="text-gray-400 mb-8">Join thousands of creators who are already streamlining their YouTube workflow with CollabTube.</p>
              <button 
                onClick={() => setShowLogin(true)}
                className="w-full bg-gradient-to-r from-red-500 to-purple-600 px-6 py-4 rounded-xl text-white font-semibold hover:from-red-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Youtube className="w-5 h-5" />
                <span>Start Free Trial</span>
              </button>
              <p className="text-xs text-gray-500 text-center mt-4">No credit card required • 14-day free trial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/20 px-6 lg:px-12 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-6 lg:mb-0">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                CollabTube
              </span>
            </div>
            <div className="flex space-x-8 text-gray-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; 2025 CollabTube. All rights reserved. Built for YouTube creators who value collaboration.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default landingPage
