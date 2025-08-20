import { jwtDecode } from 'jwt-decode';
import axios from 'axios'
import { GoogleLogin } from '@react-oauth/google';
import React, { useState, useEffect } from 'react';
import { Play, Users, Upload, CheckCircle, XCircle, Mail, Link, Youtube, ArrowRight, Star, Shield, Zap, Clock, Eye, EyeOff, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  // const login = useGoogleLogin({
//     onSuccess: async tokenResponse => {
//       try {
//         const res = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
//           headers: {
//             Authorization: `Bearer ${tokenResponse.access_token}`,
//           },
//         });
        
//         console.log('User Info:', res.data);
//         console.log("access Token:",tokenResponse.access_token);
//         console.log("Google token response:", tokenResponse);
//         console.log("Id Token:",tokenResponse.id_token);
//         console.log("res:",res);
//         // OPTIONAL: Send user info or token to your own backend
//         const backendRes = await axios.post('https://localhost:7124/api/auth/login-google', {
//            AccessToken: tokenResponse.access_token,
//            IdToken: tokenResponse.id_token,         
        
//         });

//         // Save JWT from your backend
//         localStorage.setItem('token', backendRes.data.token);
//         window.location.href = '/dashboard';

//       } catch (error) {
//         console.error('Login error:', error);
//       }
//     },
//     onError: error => {
//       console.error('Google login failed:', error);
//     },
//   });

   const Navigate = useNavigate();
  const handleLoginSuccess = async (credentialResponse) => {
    try {
      const idToken = credentialResponse.credential;
      const AccessToken=credentialResponse.AccessToken;
      const decoded = jwtDecode(idToken);
      console.log('ID Token:', idToken);
      console.log('Acess Token:', AccessToken);
      console.log('decoded data:', decoded);

      // Call Google API to get user info (optional, because id_token already has some info)
      const userInfo = {
        name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
        sub: decoded.sub,
      };

      // OPTIONAL: Send both idToken and userInfo to your backend
      const backendRes = await axios.post('https://localhost:7124/api/auth/login-google', {
       
          AccessToken:AccessToken,
          IdToken: idToken
      });
      localStorage.setItem('token', backendRes.data.token);
  
       Navigate('/Dashboard');
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const handleLoginError = () => {
    console.log('Login Failed');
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


    return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating Orbs */}
          <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-40 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-red-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-pulse delay-2000"></div>
          
          {/* Animated Grid */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform skew-y-12 animate-pulse"></div>
          
          {/* Moving Shapes */}
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-white/20 rounded-full animate-ping"></div>
          <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-purple-400/30 rounded-full animate-ping delay-1000"></div>
          <div className="absolute bottom-1/4 left-3/4 w-3 h-3 bg-red-400/20 rounded-full animate-ping delay-2000"></div>
          
          {/* Gradient Mesh */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
        </div>

        {/* Login Container */}
        <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            {/* Back Button */}
            <button 
              onClick={() => setShowLogin(false)}
              className="mb-8 flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group"
            >
              <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Home</span>
            </button>

            {/* Login Card */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              {/* Logo */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center space-x-3 mb-4">
                 
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
                <p className="text-gray-400">Sign in to continue your collaboration journey</p>
              </div>

              {/* Login Type Toggle */}
              <div className="flex bg-white/5 rounded-xl p-1 mb-8">
                <button
                  onClick={() => setLoginType('creator')}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                    loginType === 'creator' 
                      ? 'bg-gradient-to-r from-red-500 to-purple-600 text-white shadow-lg' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Channel Owner
                </button>
                <button
                  onClick={() => setLoginType('editor')}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                    loginType === 'editor' 
                      ? 'bg-gradient-to-r from-red-500 to-purple-600 text-white shadow-lg' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Editor
                </button>
              </div>

              {/* Google Login Button */}
              {loginType === 'creator' && (
                // <button
                // onSuccess={handleLoginSuccess}
                // onError={handleLoginError} 
                // className="w-full bg-white hover:bg-gray-100 text-gray-900 font-semibold py-4 px-6 rounded-xl mb-6 flex items-center justify-center space-x-3 transition-all duration-200 transform hover:scale-105 shadow-lg">
                //   <svg className="w-5 h-5" viewBox="0 0 24 24">
                //     <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                //     <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                //     <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                //     <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                //   </svg>
                //   <span>Continue with Google</span>
                // </button>
                        <div className="w-full bg-white hover:bg-gray-100 text-gray-900 font-semibold py-4 px-6 rounded-xl mb-6 flex items-center justify-center space-x-3 transition-all duration-200 transform hover:scale-105 shadow-lg">
                <h2>Login with Google</h2>
                <GoogleLogin
                    onSuccess={handleLoginSuccess}
                    onError={handleLoginError}
                />
                </div>
              )}

              {/* Divider */}
              {loginType === 'creator' && (
                <div className="flex items-center mb-6">
                  <div className="flex-1 border-t border-white/20"></div>
                  <span className="px-4 text-gray-400 text-sm">or</span>
                  <div className="flex-1 border-t border-white/20"></div>
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-purple-600 bg-white/10 border-white/20 rounded focus:ring-purple-500 focus:ring-2"
                    />
                    <span className="text-sm text-gray-300">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-500 to-purple-600 hover:from-red-600 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  Sign In as {loginType === 'creator' ? 'Channel Owner' : 'Editor'}
                </button>
              </form>

              {/* Sign Up Link */}
              <div className="text-center mt-8">
                <p className="text-gray-400">
                  Don't have an account?{' '}
                  <a href="#" className="text-purple-400 hover:text-purple-300 font-medium transition-colors">
                    Sign up here
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default Login
