import React, { useState } from 'react';
import { Menu, X, Settings, Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, AlertTriangle, MessageSquare, MapPin, BookOpen, Bell, User, Mail, Key, Eye, EyeOff } from 'lucide-react';

export default function DisasterManagementApp() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [isLogin, setIsLogin] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [user] = useState({
    username: 'student_user',
    email: 'student@college.edu',
    id: 'STU2025001'
  });

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    username: '', email: '', password: '', confirmPassword: ''
  });

  const weatherData = {
    temperature: 28,
    humidity: 65,
    condition: 'Sunny',
    location: 'Campus Area',
    alerts: [
      { id: 1, type: 'warning', message: 'Heat advisory in effect from 2 PM to 6 PM today', severity: 'medium' },
      { id: 2, type: 'info', message: 'Chance of thunderstorms tomorrow afternoon', severity: 'low' }
    ]
  };

  const handleLogin = () => {
    if (loginForm.username && loginForm.password) {
      setCurrentScreen('weather');
    }
  };

  const handleRegister = () => {
    if (registerForm.password !== registerForm.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (registerForm.username && registerForm.email && registerForm.password) {
      setCurrentScreen('weather');
    }
  };

  const LoginRegisterScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white text-center">
          <div className="bg-white bg-opacity-20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold">SafeCampus</h1>
          <p className="text-blue-100 mt-2">Disaster Management System</p>
        </div>

        <div className="flex border-b">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 font-semibold transition ${
              isLogin ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 font-semibold transition ${
              !isLogin ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'
            }`}
          >
            Register
          </button>
        </div>

        <div className="p-8">
          {isLogin ? (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={loginForm.username}
                    onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter username"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Key className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="text-right">
                <button className="text-sm text-blue-600 hover:underline">Forgot password?</button>
              </div>

              <button
                onClick={handleLogin}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition"
              >
                Login
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={registerForm.username}
                    onChange={(e) => setRegisterForm({...registerForm, username: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Choose username"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Key className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Create password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                <div className="relative">
                  <Key className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={registerForm.confirmPassword}
                    onChange={(e) => setRegisterForm({...registerForm, confirmPassword: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Confirm password"
                  />
                </div>
              </div>

              <button
                onClick={handleRegister}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition"
              >
                Create Account
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const WeatherScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button onClick={() => setShowMenu(true)} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">Weather Forecast</h1>
          <button onClick={() => setShowSettings(true)} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="bg-gradient-to-br from-blue-400 via-blue-500 to-purple-500 rounded-3xl shadow-2xl p-8 text-white">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-blue-100 mb-2">{weatherData.location}</p>
              <div className="flex items-center space-x-2">
                <Sun className="w-16 h-16" />
                <div>
                  <p className="text-6xl font-bold">{weatherData.temperature}°</p>
                  <p className="text-xl text-blue-100">{weatherData.condition}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-white bg-opacity-20 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center space-x-3">
                <Thermometer className="w-8 h-8" />
                <div>
                  <p className="text-sm text-blue-100">Temperature</p>
                  <p className="text-2xl font-semibold">{weatherData.temperature}°C</p>
                </div>
              </div>
            </div>

            <div className="bg-white bg-opacity-20 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center space-x-3">
                <Droplets className="w-8 h-8" />
                <div>
                  <p className="text-sm text-blue-100">Humidity</p>
                  <p className="text-2xl font-semibold">{weatherData.humidity}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Bell className="w-6 h-6 mr-2 text-orange-500" />
            Active Alerts
          </h2>

          {weatherData.alerts.length > 0 ? (
            <div className="space-y-3">
              {weatherData.alerts.map(alert => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-xl border-l-4 ${
                    alert.severity === 'high' ? 'border-red-500 bg-red-50' :
                    alert.severity === 'medium' ? 'border-orange-500 bg-orange-50' :
                    'border-blue-500 bg-blue-50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className={`w-5 h-5 mt-1 ${
                      alert.severity === 'high' ? 'text-red-500' :
                      alert.severity === 'medium' ? 'text-orange-500' :
                      'text-blue-500'
                    }`} />
                    <p className="text-gray-800">{alert.message}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No active alerts at the moment</p>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => setCurrentScreen('quizzes')}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition transform hover:scale-105"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-purple-100 p-4 rounded-xl">
                <BookOpen className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-lg text-gray-900">Safety Quizzes</h3>
                <p className="text-gray-600 text-sm">Test your knowledge</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('chatbot')}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition transform hover:scale-105"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 p-4 rounded-xl">
                <MessageSquare className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-lg text-gray-900">AI Assistant</h3>
                <p className="text-gray-600 text-sm">Get instant help</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );

  const SidebarMenu = () => (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity ${
          showMenu ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setShowMenu(false)}
      />
      <div
        className={`fixed left-0 top-0 bottom-0 w-80 bg-gradient-to-b from-blue-600 to-purple-600 text-white z-50 transform transition-transform ${
          showMenu ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Menu</h2>
            <button onClick={() => setShowMenu(false)} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-2">
            {[
              { name: 'Weather', icon: Cloud, screen: 'weather' },
              { name: 'Quizzes', icon: BookOpen, screen: 'quizzes' },
              { name: 'AI Chatbot', icon: MessageSquare, screen: 'chatbot' },
              { name: 'Alerts', icon: Bell, screen: 'alerts' },
              { name: 'Safe Points', icon: MapPin, screen: 'safepoints' }
            ].map((item) => (
              <button
                key={item.screen}
                onClick={() => {
                  setCurrentScreen(item.screen);
                  setShowMenu(false);
                }}
                className="w-full flex items-center space-x-4 p-4 rounded-xl hover:bg-white hover:bg-opacity-20 transition"
              >
                <item.icon className="w-6 h-6" />
                <span className="font-semibold text-lg">{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={() => {
              setCurrentScreen('login');
              setShowMenu(false);
            }}
            className="w-full bg-white bg-opacity-20 py-3 rounded-xl font-semibold hover:bg-opacity-30 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );

  const SettingsModal = () => (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4 transition-opacity ${
          showSettings ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setShowSettings(false)}
      >
        <div
          className="bg-white rounded-3xl shadow-2xl max-w-md w-full transform transition-transform"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-t-3xl text-white">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Account Settings</h2>
              <button onClick={() => setShowSettings(false)} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition">
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <User className="w-5 h-5 text-blue-600" />
                  <p className="text-sm text-gray-600">Username</p>
                </div>
                <p className="text-lg font-semibold text-gray-900 ml-8">{user.username}</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Key className="w-5 h-5 text-purple-600" />
                  <p className="text-sm text-gray-600">Student ID</p>
                </div>
                <p className="text-lg font-semibold text-gray-900 ml-8">{user.id}</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Mail className="w-5 h-5 text-green-600" />
                  <p className="text-sm text-gray-600">Email</p>
                </div>
                <p className="text-lg font-semibold text-gray-900 ml-8">{user.email}</p>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition">
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </>
  );

  const PlaceholderScreen = ({ title, icon: Icon }) => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button onClick={() => setShowMenu(true)} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">{title}</h1>
          <button onClick={() => setShowSettings(true)} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>
      <div className="max-w-7xl mx-auto p-6 flex items-center justify-center" style={{minHeight: 'calc(100vh - 70px)'}}>
        <div className="text-center">
          <Icon className="w-24 h-24 mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">{title}</h2>
          <p className="text-gray-500">Coming soon...</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {currentScreen === 'login' && <LoginRegisterScreen />}
      {currentScreen === 'weather' && <WeatherScreen />}
      {currentScreen === 'quizzes' && <PlaceholderScreen title="Safety Quizzes" icon={BookOpen} />}
      {currentScreen === 'chatbot' && <PlaceholderScreen title="AI Chatbot" icon={MessageSquare} />}
      {currentScreen === 'alerts' && <PlaceholderScreen title="Emergency Alerts" icon={Bell} />}
      {currentScreen === 'safepoints' && <PlaceholderScreen title="Safe Points" icon={MapPin} />}
      
      {currentScreen !== 'login' && (
        <>
          <SidebarMenu />
          <SettingsModal />
        </>
      )}
    </>
  );
}
