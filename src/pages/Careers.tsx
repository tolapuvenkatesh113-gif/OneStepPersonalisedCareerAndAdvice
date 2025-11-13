import React, { useState } from 'react';
import { Briefcase, TrendingUp, DollarSign, BookOpen, Users, Code, Palette, Calculator, Heart } from 'lucide-react';

interface Career {
  id: number;
  title: string;
  stream: string;
  description: string;
  skills: string[];
  salaryRange: {
    entry: number;
    experienced: number;
  };
  growthRate: string;
  icon: React.ElementType;
  education: string[];
  workEnvironment: string;
}

const Careers: React.FC = () => {
  const [selectedStream, setSelectedStream] = useState('All');
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  const careers: Career[] = [
    // Science Stream
    {
      id: 1,
      title: "Software Engineer",
      stream: "Science",
      description: "Design, develop, and maintain software applications and systems. Work with various programming languages and technologies to create efficient solutions.",
      skills: ["Programming", "Problem Solving", "Algorithm Design", "Database Management", "Version Control"],
      salaryRange: { entry: 600000, experienced: 2000000 },
      growthRate: "22%",
      icon: Code,
      education: ["B.Tech/B.E. in Computer Science", "MCA", "B.Sc. Computer Science"],
      workEnvironment: "Office-based with remote work options, collaborative team environment"
    },
    {
      id: 2,
      title: "Data Scientist",
      stream: "Science",
      description: "Analyze complex data to extract meaningful insights and help organizations make data-driven decisions using statistical methods and machine learning.",
      skills: ["Statistics", "Python/R", "Machine Learning", "Data Visualization", "SQL"],
      salaryRange: { entry: 700000, experienced: 2500000 },
      growthRate: "31%",
      icon: TrendingUp,
      education: ["B.Tech/M.Tech in Data Science", "Statistics", "Mathematics", "Computer Science"],
      workEnvironment: "Tech companies, research labs, consulting firms"
    },
    {
      id: 3,
      title: "Medical Doctor",
      stream: "Science",
      description: "Diagnose and treat patients, prescribe medications, and provide medical care across various specializations.",
      skills: ["Medical Knowledge", "Patient Care", "Communication", "Critical Thinking", "Empathy"],
      salaryRange: { entry: 800000, experienced: 3000000 },
      growthRate: "15%",
      icon: Heart,
      education: ["MBBS", "MD/MS (Specialization)", "Fellowship Programs"],
      workEnvironment: "Hospitals, clinics, private practice"
    },
    // Arts Stream
    {
      id: 4,
      title: "Graphic Designer",
      stream: "Arts",
      description: "Create visual content for print and digital media, including logos, websites, advertisements, and marketing materials.",
      skills: ["Adobe Creative Suite", "Typography", "Color Theory", "Branding", "User Interface Design"],
      salaryRange: { entry: 300000, experienced: 1200000 },
      growthRate: "13%",
      icon: Palette,
      education: ["B.Des", "B.F.A", "Diploma in Graphic Design", "Certificate Courses"],
      workEnvironment: "Design studios, advertising agencies, in-house creative teams"
    },
    {
      id: 5,
      title: "Content Writer",
      stream: "Arts",
      description: "Create engaging written content for websites, blogs, social media, and marketing campaigns across various industries.",
      skills: ["Writing", "SEO", "Research", "Content Strategy", "Social Media"],
      salaryRange: { entry: 250000, experienced: 800000 },
      growthRate: "12%",
      icon: BookOpen,
      education: ["BA in English", "Mass Communication", "Journalism", "Creative Writing"],
      workEnvironment: "Marketing agencies, media companies, freelance work"
    },
    {
      id: 6,
      title: "Interior Designer",
      stream: "Arts",
      description: "Plan and design interior spaces for homes, offices, and commercial buildings, focusing on functionality and aesthetics.",
      skills: ["Space Planning", "3D Modeling", "Color Coordination", "Project Management", "Client Relations"],
      salaryRange: { entry: 350000, experienced: 1500000 },
      growthRate: "19%",
      icon: Palette,
      education: ["B.Des Interior Design", "Diploma in Interior Design", "Architecture"],
      workEnvironment: "Design firms, architectural companies, independent practice"
    },
    // Commerce Stream
    {
      id: 7,
      title: "Financial Analyst",
      stream: "Commerce",
      description: "Analyze financial data, prepare reports, and provide recommendations for investment decisions and business strategies.",
      skills: ["Financial Modeling", "Excel", "Investment Analysis", "Risk Assessment", "Presentation"],
      salaryRange: { entry: 500000, experienced: 1800000 },
      growthRate: "16%",
      icon: Calculator,
      education: ["B.Com", "BBA Finance", "MBA Finance", "CFA", "CA"],
      workEnvironment: "Banks, investment firms, corporate finance departments"
    },
    {
      id: 8,
      title: "Digital Marketing Manager",
      stream: "Commerce",
      description: "Develop and implement online marketing strategies, manage social media campaigns, and analyze digital marketing metrics.",
      skills: ["SEO/SEM", "Social Media Marketing", "Analytics", "Content Strategy", "PPC Campaigns"],
      salaryRange: { entry: 400000, experienced: 1600000 },
      growthRate: "25%",
      icon: TrendingUp,
      education: ["BBA", "MBA Marketing", "Digital Marketing Certification", "Mass Communication"],
      workEnvironment: "Marketing agencies, e-commerce companies, corporate marketing teams"
    },
    {
      id: 9,
      title: "Investment Banker",
      stream: "Commerce",
      description: "Help corporations and governments raise capital, facilitate mergers and acquisitions, and provide financial advisory services.",
      skills: ["Financial Analysis", "Valuation", "Client Relations", "Presentation", "Market Research"],
      salaryRange: { entry: 1200000, experienced: 5000000 },
      growthRate: "10%",
      icon: DollarSign,
      education: ["MBA Finance", "CA", "CFA", "Economics", "Finance"],
      workEnvironment: "Investment banks, financial services firms"
    },
    // Social Sciences
    {
      id: 10,
      title: "Human Resources Manager",
      stream: "Social Sciences",
      description: "Manage employee relations, recruitment, training, and organizational development to create positive workplace culture.",
      skills: ["People Management", "Communication", "Conflict Resolution", "Policy Development", "Training"],
      salaryRange: { entry: 450000, experienced: 1500000 },
      growthRate: "18%",
      icon: Users,
      education: ["MBA HR", "MA Psychology", "Industrial Relations", "HR Certification"],
      workEnvironment: "Corporate offices, consulting firms, government organizations"
    },
    {
      id: 11,
      title: "Social Worker",
      stream: "Social Sciences",
      description: "Help individuals, families, and communities overcome challenges and improve their quality of life through support services.",
      skills: ["Counseling", "Case Management", "Community Outreach", "Crisis Intervention", "Advocacy"],
      salaryRange: { entry: 300000, experienced: 800000 },
      growthRate: "20%",
      icon: Heart,
      education: ["MSW", "BA/MA Social Work", "Psychology", "Sociology"],
      workEnvironment: "NGOs, government agencies, healthcare facilities, schools"
    },
    {
      id: 12,
      title: "Teacher/Educator",
      stream: "Social Sciences",
      description: "Educate and inspire students across various subjects and grade levels, develop curriculum, and assess student progress.",
      skills: ["Subject Expertise", "Classroom Management", "Curriculum Development", "Student Assessment", "Communication"],
      salaryRange: { entry: 350000, experienced: 1000000 },
      growthRate: "14%",
      icon: BookOpen,
      education: ["B.Ed", "Subject-specific Bachelor's", "M.Ed", "Teaching Certification"],
      workEnvironment: "Schools, colleges, online education platforms, tutoring centers"
    }
  ];

  const streams = ['All', 'Science', 'Arts', 'Commerce', 'Social Sciences'];
  
  const filteredCareers = selectedStream === 'All' 
    ? careers 
    : careers.filter(career => career.stream === selectedStream);

  const streamColors = {
    'Science': 'bg-green-500',
    'Arts': 'bg-purple-500',
    'Commerce': 'bg-blue-500',
    'Social Sciences': 'bg-orange-500'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Career Paths</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover various career opportunities, their requirements, and growth potential across different streams
          </p>
        </div>

        {/* Stream Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {streams.map(stream => (
            <button
              key={stream}
              onClick={() => setSelectedStream(stream)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedStream === stream
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {stream}
            </button>
          ))}
        </div>

        {/* Careers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredCareers.map(career => (
            <div
              key={career.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedCareer(career)}
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-lg ${streamColors[career.stream]} text-white mr-4`}>
                  <career.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{career.title}</h3>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full text-white ${streamColors[career.stream]}`}>
                    {career.stream}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-3">{career.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <DollarSign className="h-4 w-4 mr-2" />
                  ₹{career.salaryRange.entry.toLocaleString()} - ₹{career.salaryRange.experienced.toLocaleString()}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  {career.growthRate} growth rate
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Key Skills:</h4>
                <div className="flex flex-wrap gap-1">
                  {career.skills.slice(0, 3).map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {skill}
                    </span>
                  ))}
                  {career.skills.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      +{career.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                View Details
              </button>
            </div>
          ))}
        </div>

        {/* Career Detail Modal */}
        {selectedCareer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <div className={`p-3 rounded-lg ${streamColors[selectedCareer.stream]} text-white mr-4`}>
                      <selectedCareer.icon className="h-8 w-8" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedCareer.title}</h2>
                      <span className={`inline-block px-3 py-1 text-sm rounded-full text-white ${streamColors[selectedCareer.stream]}`}>
                        {selectedCareer.stream}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCareer(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-600">{selectedCareer.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Salary Range</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Entry Level:</span>
                          <span className="font-medium">₹{selectedCareer.salaryRange.entry.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Experienced:</span>
                          <span className="font-medium">₹{selectedCareer.salaryRange.experienced.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Growth Rate</h3>
                      <div className="flex items-center">
                        <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                        <span className="text-2xl font-bold text-green-500">{selectedCareer.growthRate}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Required Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCareer.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Education Requirements</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {selectedCareer.education.map((edu, index) => (
                        <li key={index}>{edu}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Work Environment</h3>
                    <p className="text-gray-600">{selectedCareer.workEnvironment}</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <button
                    onClick={() => setSelectedCareer(null)}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Careers;