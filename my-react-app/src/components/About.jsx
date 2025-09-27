import React from 'react';

const About = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden" id="about">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-sky-100/50 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Tentang <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Saya</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Mari mengenal saya lebih dekat</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800 leading-tight">
              Saya adalah seorang UI/UX designer yang passionate dalam menciptakan pengalaman digital yang indah dan fungsional
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Dengan fokus yang kuat pada user-centered design, saya mengkhususkan diri dalam menciptakan 
              antarmuka yang intuitif dan pengalaman pengguna yang seamless. Perjalanan saya dimulai dengan 
              ketertarikan pada bagaimana desain dapat memecahkan masalah nyata dan meningkatkan kehidupan orang.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Saya percaya pada kekuatan desain yang baik, riset pengguna, dan interaksi yang thoughtful. 
              Ketika tidak sedang mendesain, Anda dapat menemukan saya menjelajahi tren desain, membuat sketsa ide, 
              atau mempelajari teknologi frontend baru untuk mewujudkan desain saya.
            </p>
            
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
                <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
                <div className="text-sm text-gray-600 font-medium">Projek Desain</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-100">
                <div className="text-3xl font-bold text-sky-600 mb-2">3+</div>
                <div className="text-sm text-gray-600 font-medium">Tahun Pengalaman</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
                <div className="text-3xl font-bold text-indigo-600 mb-2">15+</div>
                <div className="text-sm text-gray-600 font-medium">Klien Puas</div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-96 h-64 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-3xl p-6 shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="w-full h-full bg-white rounded-2xl overflow-hidden shadow-lg relative">
                  <img 
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop" 
                    alt="Workspace" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent flex items-end">
                    <div className="p-6 text-white">
                      <h4 className="text-xl font-bold mb-2">Selalu Belajar</h4>
                      <p className="text-sm opacity-90">Terus mengikuti teknologi dan praktik terbaru</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-full p-4 shadow-lg border-4 border-blue-100">
                <div className="text-2xl">🚀</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
