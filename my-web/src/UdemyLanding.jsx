import React, { useState } from "react";

const siteData = {
  hero: {
    title: "Learn anything — online courses, certificates, and degrees",
    subtitle:
      "Build your skills with courses taught by real-world instructors.",
  },

  categories: [
    { id: 1, name: "Development", icon: "💻" },
    { id: 2, name: "Business", icon: "📈" },
    { id: 3, name: "Finance", icon: "💰" },
    { id: 4, name: "IT & Software", icon: "🖥️" },
    { id: 5, name: "Photography", icon: "📸" },
    { id: 6, name: "Design", icon: "🎨" },
    { id: 7, name: "Marketing", icon: "📢" },
    { id: 8, name: "Music", icon: "🎵" },
  ],

  courses: [
    {
      id: 101,
      title: "The Complete JavaScript Course 2025: From Zero to Expert",
      author: "Jonas Schmedtmann",
      rating: 4.7,
      reviews: 125432,
      students: 254321,
      price: 12.99,
      originalPrice: 94.99,
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?fit=crop&w=800&q=60",
      category: "Development",
      bestseller: true,
    },
    {
      id: 102,
      title: "React - The Complete Guide (incl. Hooks, React Router)",
      author: "Maximilian Schwarzmüller",
      rating: 4.6,
      reviews: 98765,
      students: 198432,
      price: 11.99,
      originalPrice: 89.99,
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?fit=crop&w=800&q=60",
      category: "Development",
      bestseller: true,
    },
    {
      id: 103,
      title: "Complete Digital Marketing Course",
      author: "Daragh Walsh",
      rating: 4.5,
      reviews: 54321,
      students: 120112,
      price: 9.99,
      originalPrice: 79.99,
      image:
        "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?fit=crop&w=800&q=60",
      category: "Business",
      bestseller: true,
    },
    {
      id: 104,
      title: "Photography Masterclass: A Complete Guide to Photography",
      author: "Phil Ebiner",
      rating: 4.4,
      reviews: 32145,
      students: 98021,
      price: 14.99,
      originalPrice: 99.99,
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?fit=crop&w=800&q=60",
      category: "Photography",
    },
    {
      id: 105,
      title: "Python for Data Science and Machine Learning Bootcamp",
      author: "Jose Portilla",
      rating: 4.8,
      reviews: 156789,
      students: 312456,
      price: 13.99,
      originalPrice: 109.99,
      image:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?fit=crop&w=800&q=60",
      category: "Development",
      bestseller: true,
    },
    {
      id: 106,
      title: "The Complete Web Development Bootcamp",
      author: "Angela Yu",
      rating: 4.7,
      reviews: 234567,
      students: 456789,
      price: 12.99,
      originalPrice: 94.99,
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?fit=crop&w=800&q=60",
      category: "Development",
      bestseller: true,
    },
    {
      id: 107,
      title: "UI/UX Design Bootcamp: From Zero to Hero",
      author: "Daniel Walter Scott",
      rating: 4.6,
      reviews: 87654,
      students: 167890,
      price: 15.99,
      originalPrice: 119.99,
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?fit=crop&w=800&q=60",
      category: "Design",
      bestseller: true,
    },
    {
      id: 108,
      title: "AWS Certified Solutions Architect - Associate",
      author: "Ryan Kroonenburg",
      rating: 4.5,
      reviews: 65432,
      students: 134567,
      price: 16.99,
      originalPrice: 129.99,
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?fit=crop&w=800&q=60",
      category: "IT & Software",
    },
  ],

  companies: [
    { id: "c1", name: "Booking.com", logo: "https://logo.clearbit.com/booking.com" },
    { id: "c2", name: "Eventbrite", logo: "https://logo.clearbit.com/eventbrite.com" },
    { id: "c3", name: "Airbnb", logo: "https://logo.clearbit.com/airbnb.com" },
    { id: "c4", name: "Volkswagen", logo: "https://logo.clearbit.com/volkswagen.com" },
    { id: "c5", name: "NASA", logo: "https://logo.clearbit.com/nasa.gov" },
    { id: "c6", name: "Netflix", logo: "https://logo.clearbit.com/netflix.com" },
  ],
};

function StarRating({ rating, reviews }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  return (
    <div className="flex items-center gap-1">
      <span className="font-bold text-sm text-udemy-dark">{rating.toFixed(1)}</span>
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => {
          if (i < fullStars) {
            return (
              <svg
                key={i}
                className="h-3.5 w-3.5 text-yellow-400 fill-current"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.375 2.455a1 1 0 00-.363 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.357 2.516c-.784.57-1.838-.197-1.539-1.118l1.287-3.97a1 1 0 00-.363-1.118L2.653 9.397c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.286-3.97z" />
              </svg>
            );
          } else if (i === fullStars && hasHalfStar) {
            return (
              <svg
                key={i}
                className="h-3.5 w-3.5 text-yellow-400 fill-current"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`half-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="50%" stopColor="currentColor" />
                    <stop offset="50%" stopColor="transparent" stopOpacity="1" />
                  </linearGradient>
                </defs>
                <path
                  fill={`url(#half-${i})`}
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.375 2.455a1 1 0 00-.363 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.357 2.516c-.784.57-1.838-.197-1.539-1.118l1.287-3.97a1 1 0 00-.363-1.118L2.653 9.397c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.286-3.97z"
                />
              </svg>
            );
          } else {
            return (
              <svg
                key={i}
                className="h-3.5 w-3.5 text-gray-300 fill-current"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.375 2.455a1 1 0 00-.363 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.357 2.516c-.784.57-1.838-.197-1.539-1.118l1.287-3.97a1 1 0 00-.363-1.118L2.653 9.397c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.286-3.97z" />
              </svg>
            );
          }
        })}
      </div>
      {reviews && (
        <span className="text-xs text-gray-600 ml-1">
          ({reviews > 1000 ? (reviews / 1000).toFixed(1) + "k" : reviews})
        </span>
      )}
    </div>
  );
}

function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "k";
  }
  return num.toString();
}

export default function UdemyLanding() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredCourses = siteData.courses.filter((c) => {
    const matchesQuery = c.title.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = selectedCategory
      ? c.category === selectedCategory
      : true;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-green-50 border-b border-green-200 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-700">
              New-learner offer | Courses from $12.99. <button className="text-udemy-purple underline font-semibold">Click to see savings</button>
            </span>
            <button className="bg-udemy-purple text-white px-4 py-1 rounded-sm text-xs font-semibold hover:bg-udemy-purple-hover">
              Click to redeem
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="flex items-center cursor-pointer">
                <span className="text-3xl font-bold text-udemy-purple tracking-tight">udemy</span>
              </div>
              <nav className="hidden lg:flex gap-4 items-center text-sm">
                <button className="text-gray-700 hover:text-udemy-purple transition-colors font-medium">
                  Categories
                </button>
                <button className="text-gray-700 hover:text-udemy-purple transition-colors font-medium">
                  Udemy Business
                </button>
                <button className="text-gray-700 hover:text-udemy-purple transition-colors font-medium">
                  Teach on Udemy
                </button>
              </nav>
            </div>

            <div className="flex-1 max-w-xl mx-4 hidden md:block">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for anything"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-udemy-purple focus:border-udemy-purple"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center gap-2 text-gray-700 hover:text-udemy-purple transition-colors">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </button>
              <button className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-udemy-purple transition-colors border border-transparent hover:border-gray-300 rounded-sm">
                Log in
              </button>
              <button className="px-4 py-2 text-sm font-semibold bg-udemy-purple text-white rounded-sm hover:bg-udemy-purple-hover transition-colors">
                Sign up
              </button>
              <button className="lg:hidden p-2 text-gray-700">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Light Background with Card */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left Side - Welcome Card */}
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-10">
              <div className="mb-4">
                <p className="text-lg md:text-xl text-udemy-purple font-semibold mb-2">
                  Welcome, Nourhan Hesham Elsayed! 👋
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  Ready to start your learning journey?
                </p>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-udemy-dark leading-tight mb-4">
                Jump into learning — for less
              </h1>
              <p className="text-lg text-gray-700 mb-6">
                If you're new to Udemy, we've got good news: For a limited time, courses start at just $12.99 for new learners!
              </p>
              <button className="bg-udemy-purple text-white px-6 py-3 rounded-sm font-semibold hover:bg-udemy-purple-hover transition-colors">
                Sign up now
              </button>
            </div>

            {/* Right Side - Illustration/Image */}
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1557800636-894a64c1696f?fit=crop&w=900&q=80"
                alt="Learning illustration"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>

          {/* Category Pills Below Hero */}
          <div className="mt-8">
            <p className="text-sm text-gray-600 mb-4 font-medium">Popular categories:</p>
            <div className="flex flex-wrap gap-2">
              {siteData.categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() =>
                    setSelectedCategory(
                      selectedCategory === cat.name ? null : cat.name
                    )
                  }
                  className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${
                    selectedCategory === cat.name
                      ? "bg-udemy-purple text-white border-udemy-purple"
                      : "bg-white text-gray-700 border-gray-300 hover:border-udemy-purple hover:text-udemy-purple"
                  }`}
                >
                  <span className="mr-2">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Courses Section */}
        <section className="py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-udemy-dark">
              {selectedCategory ? `${selectedCategory} Courses` : "Popular on Udemy"}
            </h2>
            {filteredCourses.length > 0 && (
              <button className="text-sm font-semibold text-udemy-purple hover:underline">
                See all
              </button>
            )}
          </div>

          {filteredCourses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No courses found. Try a different search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white border border-gray-200 rounded overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer group"
                >
                  <div className="relative">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    {course.bestseller && (
                      <div className="absolute top-2 left-2 bg-udemy-orange text-udemy-dark px-2 py-1 text-xs font-bold">
                        Bestseller
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-sm mb-2 line-clamp-2 min-h-[2.5rem] text-udemy-dark group-hover:text-udemy-purple transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs text-gray-600 mb-2">{course.author}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <StarRating rating={course.rating} reviews={course.reviews} />
                    </div>
                    <p className="text-xs text-gray-600 mb-3">
                      {formatNumber(course.students)} students
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-lg font-bold text-udemy-dark">
                        ${course.price.toFixed(2)}
                      </span>
                      {course.originalPrice && (
                        <>
                          <span className="text-sm text-gray-500 line-through">
                            ${course.originalPrice.toFixed(2)}
                          </span>
                          <span className="text-xs font-semibold text-red-600">
                            {Math.round(
                              ((course.originalPrice - course.price) /
                                course.originalPrice) *
                                100
                            )}
                            % off
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Companies Section */}
        <section className="py-16 border-t border-gray-200">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-wide text-gray-500 mb-2">
              Trusted by
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-udemy-dark">
              Leading companies around the world
            </h3>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {siteData.companies.map((company) => (
              <div
                key={company.id}
                className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-8 md:h-12 object-contain grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-udemy-dark text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Udemy Business</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Teach on Udemy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Get the app
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Careers</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Help and Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Affiliate
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Terms</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Cookie settings
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Sitemap
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Languages</h4>
              <button className="px-4 py-2 border border-gray-600 rounded text-sm hover:bg-gray-800 transition-colors">
                English
              </button>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <span className="text-2xl font-bold">udemy</span>
            </div>
            <p className="text-sm text-gray-400">
              © 2025 Udemy Clone - Built for a web assignment by Nourhan Hesham Elsayed
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
