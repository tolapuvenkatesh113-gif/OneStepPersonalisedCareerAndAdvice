import React, { useState, useMemo } from 'react';
import { Search, MapPin, DollarSign, GraduationCap, Filter, Star } from 'lucide-react';

interface College {
  id: number;
  name: string;
  location: string;
  state: string;
  type: 'Government' | 'Private';
  courses: string[];
  fees: {
    min: number;
    max: number;
  };
  rating: number;
  established: number;
  image: string;
  highlights: string[];
}

const Colleges: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [maxFees, setMaxFees] = useState(500000);
  const [showFilters, setShowFilters] = useState(false);

  const colleges: College[] = [
    {
      id: 1,
      name: "Indian Institute of Technology Delhi",
      location: "New Delhi",
      state: "Delhi",
      type: "Government",
      courses: ["Computer Science", "Mechanical Engineering", "Electrical Engineering", "Civil Engineering"],
      fees: { min: 200000, max: 250000 },
      rating: 4.8,
      established: 1961,
      image: "https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg",
      highlights: ["Top Engineering College", "Excellent Placement Records", "World-class Faculty"]
    },
    {
      id: 2,
      name: "Delhi University",
      location: "New Delhi",
      state: "Delhi",
      type: "Government",
      courses: ["Arts", "Commerce", "Science", "Law"],
      fees: { min: 15000, max: 50000 },
      rating: 4.5,
      established: 1922,
      image: "https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg",
      highlights: ["Historic University", "Diverse Courses", "Affordable Education"]
    },
    {
      id: 3,
      name: "Manipal Institute of Technology",
      location: "Manipal",
      state: "Karnataka",
      type: "Private",
      courses: ["Computer Science", "Information Technology", "Biotechnology", "Mechanical Engineering"],
      fees: { min: 300000, max: 400000 },
      rating: 4.3,
      established: 1957,
      image: "https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg",
      highlights: ["Modern Infrastructure", "Industry Partnerships", "International Exposure"]
    },
    {
      id: 4,
      name: "Christ University",
      location: "Bangalore",
      state: "Karnataka",
      type: "Private",
      courses: ["Business Administration", "Arts", "Science", "Law", "Commerce"],
      fees: { min: 150000, max: 300000 },
      rating: 4.4,
      established: 1969,
      image: "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg",
      highlights: ["Holistic Education", "Research Focus", "Cultural Diversity"]
    },
    {
      id: 5,
      name: "Jadavpur University",
      location: "Kolkata",
      state: "West Bengal",
      type: "Government",
      courses: ["Engineering", "Arts", "Science", "Architecture"],
      fees: { min: 25000, max: 75000 },
      rating: 4.6,
      established: 1955,
      image: "https://images.pexels.com/photos/159775/library-books-bookshelf-reading-159775.jpeg",
      highlights: ["Academic Excellence", "Research Innovation", "Alumni Network"]
    },
    {
      id: 6,
      name: "Symbiosis International University",
      location: "Pune",
      state: "Maharashtra",
      type: "Private",
      courses: ["Management", "Law", "Media Studies", "Design", "Engineering"],
      fees: { min: 200000, max: 450000 },
      rating: 4.2,
      established: 1971,
      image: "https://images.pexels.com/photos/289737/pexels-photo-289737.jpeg",
      highlights: ["International Programs", "Industry Interface", "Innovation Hub"]
    }
  ];

  const states = [...new Set(colleges.map(college => college.state))].sort();
  const courses = [...new Set(colleges.flatMap(college => college.courses))].sort();

  const filteredColleges = useMemo(() => {
    return colleges.filter(college => {
      const matchesSearch = college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          college.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesState = !selectedState || college.state === selectedState;
      const matchesType = !selectedType || college.type === selectedType;
      const matchesCourse = !selectedCourse || college.courses.includes(selectedCourse);
      const matchesFees = college.fees.max <= maxFees;

      return matchesSearch && matchesState && matchesType && matchesCourse && matchesFees;
    });
  }, [searchTerm, selectedState, selectedType, selectedCourse, maxFees]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedState('');
    setSelectedType('');
    setSelectedCourse('');
    setMaxFees(500000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Perfect College</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the best educational institutions based on your preferences and career goals
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search colleges by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Filter className="h-5 w-5 mr-2" />
              Filters
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All States</option>
                  {states.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Types</option>
                  <option value="Government">Government</option>
                  <option value="Private">Private</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Course</label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Courses</option>
                  {courses.map(course => (
                    <option key={course} value={course}>{course}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Fees: ₹{maxFees.toLocaleString()}
                </label>
                <input
                  type="range"
                  min="10000"
                  max="500000"
                  step="10000"
                  value={maxFees}
                  onChange={(e) => setMaxFees(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Clear Filters */}
          {(searchTerm || selectedState || selectedType || selectedCourse || maxFees < 500000) && (
            <div className="pt-4 border-t mt-4">
              <button
                onClick={clearFilters}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredColleges.length} college{filteredColleges.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Colleges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredColleges.map(college => (
            <div key={college.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <img
                src={college.image}
                alt={college.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{college.name}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    college.type === 'Government' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {college.type}
                  </span>
                </div>

                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{college.location}, {college.state}</span>
                </div>

                <div className="flex items-center text-gray-600 mb-2">
                  <DollarSign className="h-4 w-4 mr-1" />
                  <span className="text-sm">₹{college.fees.min.toLocaleString()} - ₹{college.fees.max.toLocaleString()}</span>
                </div>

                <div className="flex items-center text-gray-600 mb-4">
                  <Star className="h-4 w-4 mr-1 text-yellow-500 fill-current" />
                  <span className="text-sm">{college.rating} • Est. {college.established}</span>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Popular Courses:</h4>
                  <div className="flex flex-wrap gap-1">
                    {college.courses.slice(0, 3).map((course, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {course}
                      </span>
                    ))}
                    {college.courses.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        +{college.courses.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Highlights:</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {college.highlights.map((highlight, index) => (
                      <li key={index}>• {highlight}</li>
                    ))}
                  </ul>
                </div>

                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredColleges.length === 0 && (
          <div className="text-center py-12">
            <GraduationCap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No colleges found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
            <button
              onClick={clearFilters}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Colleges;