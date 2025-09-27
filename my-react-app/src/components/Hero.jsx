import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight">
              Halo, Saya <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Yan Mirza</span>
            </h1>
            <h2 className="text-2xl lg:text-3xl font-semibold text-blue-700 mb-6">
              UI/UX Designer
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl">
              Bersemangat dalam menciptakan pengalaman digital yang indah, fungsional, dan berpusat pada pengguna. 
              Saya mewujudkan ide menjadi kenyataan melalui kode yang bersih dan desain yang thoughtful.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                Lihat Karya Saya
              </button>
              <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300">
                Unduh CV
              </button>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="w-full h-full bg-white rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src="" 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-2xl animate-bounce shadow-lg">
                💻
              </div>
              <div className="absolute -bottom-4 -left-4 w-14 h-14 bg-indigo-500 rounded-full flex items-center justify-center text-xl animate-pulse shadow-lg">
                🎨
              </div>
              <div className="absolute top-1/2 -right-8 w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center text-lg animate-ping shadow-lg">
                ⚡
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
          <div className="animate-bounce">
            <div className="text-3xl text-blue-600 mb-2">↓</div>
            <span className="text-sm text-gray-600 font-medium">Gulir untuk menjelajah</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
