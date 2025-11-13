import React, { useState } from 'react';
import { BookOpen, ExternalLink, Award, DollarSign, Globe, Video, FileText, Users } from 'lucide-react';

interface Resource {
  id: number;
  title: string;
  description: string;
  category: string;
  type: 'Course' | 'Scholarship' | 'Portal' | 'Tool';
  url: string;
  provider: string;
  icon: React.ElementType;
  free: boolean;
  rating?: number;
}

const Resources: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const resources: Resource[] = [
    // Courses
    {
      id: 1,
      title: "Introduction to Computer Science",
      description: "Learn the fundamentals of computer science including programming, algorithms, and data structures.",
      category: "Technology",
      type: "Course",
      url: "https://www.edx.org/course/introduction-computer-science-harvardx-cs50x",
      provider: "Harvard University (edX)",
      icon: Video,
      free: true,
      rating: 4.8
    },
    {
      id: 2,
      title: "Digital Marketing Fundamentals",
      description: "Master digital marketing strategies, social media marketing, and online advertising techniques.",
      category: "Business",
      type: "Course",
      url: "https://www.coursera.org/learn/digital-marketing",
      provider: "Google (Coursera)",
      icon: Video,
      free: true,
      rating: 4.6
    },
    {
      id: 3,
      title: "Graphic Design Basics",
      description: "Learn design principles, color theory, and tools like Adobe Photoshop and Illustrator.",
      category: "Design",
      type: "Course",
      url: "https://www.udemy.com/course/graphic-design-masterclass",
      provider: "Udemy",
      icon: Video,
      free: false,
      rating: 4.5
    },
    {
      id: 4,
      title: "Data Science with Python",
      description: "Comprehensive course covering data analysis, machine learning, and statistical modeling with Python.",
      category: "Technology",
      type: "Course",
      url: "https://www.coursera.org/specializations/data-science-python",
      provider: "University of Michigan (Coursera)",
      icon: Video,
      free: false,
      rating: 4.7
    },

    // Scholarships
    {
      id: 5,
      title: "KVPY Scholarship",
      description: "Kishore Vaigyanik Protsahan Yojana for students pursuing careers in basic sciences.",
      category: "Science",
      type: "Scholarship",
      url: "http://kvpy.iisc.ernet.in/",
      provider: "Indian Institute of Science",
      icon: Award,
      free: true
    },
    {
      id: 6,
      title: "INSPIRE Scholarship",
      description: "Innovation in Science Pursuit for Inspired Research scholarship for science students.",
      category: "Science",
      type: "Scholarship",
      url: "http://online-inspire.gov.in/",
      provider: "Department of Science & Technology",
      icon: Award,
      free: true
    },
    {
      id: 7,
      title: "National Talent Search Examination",
      description: "NTSE scholarship for academic excellence and intellectual ability.",
      category: "General",
      type: "Scholarship",
      url: "http://www.ncert.nic.in/programmes/talent_exam/talent_exam.html",
      provider: "NCERT",
      icon: Award,
      free: true
    },
    {
      id: 8,
      title: "Sitaram Jindal Foundation Scholarship",
      description: "Merit-based scholarship for economically disadvantaged students.",
      category: "General",
      type: "Scholarship",
      url: "https://www.sitaramjindalfoundation.org/",
      provider: "Sitaram Jindal Foundation",
      icon: Award,
      free: true
    },

    // Government Portals
    {
      id: 9,
      title: "National Scholarship Portal",
      description: "One-stop platform for various government scholarships and financial assistance programs.",
      category: "Government",
      type: "Portal",
      url: "https://scholarships.gov.in/",
      provider: "Government of India",
      icon: Globe,
      free: true
    },
    {
      id: 10,
      title: "Skill India Portal",
      description: "Platform for skill development courses and certification programs across various industries.",
      category: "Government",
      type: "Portal",
      url: "https://www.skillindia.gov.in/",
      provider: "Ministry of Skill Development",
      icon: Globe,
      free: true
    },
    {
      id: 11,
      title: "SWAYAM Platform",
      description: "Free online courses from top Indian institutions and universities.",
      category: "Education",
      type: "Portal",
      url: "https://swayam.gov.in/",
      provider: "Ministry of Education",
      icon: Globe,
      free: true
    },
    {
      id: 12,
      title: "Pradhan Mantri Kaushal Vikas Yojana",
      description: "Skill development and training programs for youth employment.",
      category: "Government",
      type: "Portal",
      url: "https://www.pmkvyofficial.org/",
      provider: "Government of India",
      icon: Globe,
      free: true
    },

    // Tools and Resources
    {
      id: 13,
      title: "Khan Academy",
      description: "Free educational resources covering math, science, programming, and more.",
      category: "Education",
      type: "Tool",
      url: "https://www.khanacademy.org/",
      provider: "Khan Academy",
      icon: BookOpen,
      free: true,
      rating: 4.9
    },
    {
      id: 14,
      title: "GitHub Student Pack",
      description: "Free developer tools and resources for students learning to code.",
      category: "Technology",
      type: "Tool",
      url: "https://education.github.com/pack",
      provider: "GitHub",
      icon: FileText,
      free: true
    },
    {
      id: 15,
      title: "Canva for Education",
      description: "Free graphic design tool for creating presentations, posters, and social media content.",
      category: "Design",
      type: "Tool",
      url: "https://www.canva.com/education/",
      provider: "Canva",
      icon: FileText,
      free: true,
      rating: 4.4
    },
    {
      id: 16,
      title: "LinkedIn Learning",
      description: "Professional development courses covering business, technology, and creative skills.",
      category: "Business",
      type: "Course",
      url: "https://www.linkedin.com/learning/",
      provider: "LinkedIn",
      icon: Video,
      free: false,
      rating: 4.3
    }
  ];

  const categories = ['All', ...new Set(resources.map(resource => resource.category))];
  const types = ['All', 'Course', 'Scholarship', 'Portal', 'Tool'];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
    const matchesType = selectedType === 'All' || resource.type === selectedType;
    return matchesCategory && matchesType;
  });

  const typeColors = {
    'Course': 'bg-blue-100 text-blue-800',
    'Scholarship': 'bg-green-100 text-green-800',
    'Portal': 'bg-purple-100 text-purple-800',
    'Tool': 'bg-orange-100 text-orange-800'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Learning Resources Hub</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover free courses, scholarships, government portals, and tools to accelerate your career journey
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{resources.filter(r => r.type === 'Course').length}</div>
            <div className="text-gray-600">Courses</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-green-600">{resources.filter(r => r.type === 'Scholarship').length}</div>
            <div className="text-gray-600">Scholarships</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-purple-600">{resources.filter(r => r.type === 'Portal').length}</div>
            <div className="text-gray-600">Portals</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-orange-600">{resources.filter(r => r.type === 'Tool').length}</div>
            <div className="text-gray-600">Tools</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map(resource => (
            <div key={resource.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="p-3 bg-gray-100 rounded-lg mr-4">
                    <resource.icon className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${typeColors[resource.type]}`}>
                      {resource.type}
                    </span>
                    {resource.free && (
                      <span className="inline-block px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 ml-1">
                        Free
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">{resource.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{resource.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-2" />
                  {resource.provider}
                </div>
                {resource.rating && (
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1">{resource.rating}/5</span>
                  </div>
                )}
              </div>

              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                Visit Resource
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </div>
          ))}
        </div>

        {/* Additional Resources Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Government Initiatives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Digital India Initiative</h3>
              <p className="mb-4">Empowering citizens with digital skills and creating employment opportunities in the technology sector.</p>
              <a href="https://digitalindia.gov.in/" target="_blank" rel="noopener noreferrer" className="text-white underline">
                Learn More →
              </a>
            </div>
            <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Startup India</h3>
              <p className="mb-4">Support for entrepreneurs and startups through funding, mentorship, and policy initiatives.</p>
              <a href="https://www.startupindia.gov.in/" target="_blank" rel="noopener noreferrer" className="text-white underline">
                Learn More →
              </a>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-16 bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Tips for Success</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Continuous Learning</h3>
              <p className="text-gray-600 text-sm">Stay updated with the latest skills and technologies in your field through online courses and certifications.</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Network Building</h3>
              <p className="text-gray-600 text-sm">Connect with professionals in your industry through online platforms and attend networking events.</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Apply for Scholarships</h3>
              <p className="text-gray-600 text-sm">Take advantage of various scholarship programs to fund your education and skill development.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;