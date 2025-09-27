import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "UI/UX Design",
      skills: [
        { name: "Figma", level: 95, icon: "🎯" },
        { name: "Canva", level: 90, icon: "🎨" },
        { name: "Prototyping", level: 92, icon: "🔄" }
      ]
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "HTML5", level: 95, icon: "🌐" },
        { name: "CSS/SCSS", level: 90, icon: "🎨" },
        { name: "JavaScript", level: 85, icon: "🟨" },
        { name: "React", level: 80, icon: "⚛️" },
        { name: "Tailwind CSS", level: 88, icon: "💨" }
      ]
    }
  ];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Mobile App",
      description: "Desain aplikasi mobile untuk platform e-commerce dengan fokus pada user experience yang intuitif dan modern. Menggunakan design system yang konsisten dan user-friendly.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      tags: ["UI/UX Design", "Mobile App", "Figma"],
      category: "Mobile Design"
    },
    {
      id: 2,
      title: "Dashboard Analytics",
      description: "Redesign dashboard analytics untuk startup fintech. Memfokuskan pada data visualization yang mudah dipahami dan actionable insights untuk user.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      tags: ["Dashboard", "Data Visualization", "Web Design"],
      category: "Web Design"
    },
    {
      id: 3,
      title: "Food Delivery Website",
      description: "Website responsive untuk layanan food delivery dengan implementasi frontend menggunakan React dan Tailwind CSS. Fokus pada performance dan user experience.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop",
      tags: ["React", "Tailwind CSS", "Responsive"],
      category: "Frontend Development"
    },
    {
      id: 4,
      title: "Banking App Redesign",
      description: "Redesign aplikasi mobile banking dengan pendekatan user-centered design. Meningkatkan usability dan mengurangi friction dalam user journey.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
      tags: ["Mobile App", "Banking", "UX Research"],
      category: "Mobile Design"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 relative overflow-hidden" id="skills">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-200/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6">
            Keahlian & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Projek</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Menampilkan keahlian teknis dan projek-projek yang telah saya kerjakan
          </p>
        </div>

        {/* Skills Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Keahlian Teknis</h3>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            {skillCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300">
                <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">{category.title}</h4>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{skill.icon}</span>
                          <span className="font-semibold text-gray-700">{skill.name}</span>
                        </div>
                        <span className="text-sm font-bold text-blue-600">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Tools & Expertise */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
            <h4 className="text-2xl font-bold text-gray-800 mb-6 text-center">Tools & Keahlian Lainnya</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Riset Pengguna", "Wireframing", "Responsive Design", 
                "Design System", "Usability Testing", "Interaction Design",
                "Visual Design", "Git", "Kolaborasi Tim"
              ].map((tag, index) => (
                <span 
                  key={index} 
                  className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 rounded-full text-sm font-medium border border-blue-200 hover:from-blue-200 hover:to-indigo-200 transition-all duration-300 cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Projek Terbaru</h3>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={project.id} className="group bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-500 hover:scale-105">
                {/* Project Image */}
                <div className="relative overflow-hidden h-64">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                {/* Project Content */}
                <div className="p-8">
                  <h4 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {project.title}
                  </h4>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Project Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 text-xs font-medium rounded-full border border-blue-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Skills;
