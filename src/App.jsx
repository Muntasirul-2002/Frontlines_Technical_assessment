import { Building, Filter, Search } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
const mockCompanies = [
  {
    id: 1,
    name: "TechCorp Solutions",
    location: "San Francisco, CA",
    industry: "Technology",
    employees: 500,
    founded: 2015,
  },
  {
    id: 2,
    name: "Green Energy Inc",
    location: "Austin, TX",
    industry: "Energy",
    employees: 250,
    founded: 2018,
  },
  {
    id: 3,
    name: "HealthFirst Medical",
    location: "Boston, MA",
    industry: "Healthcare",
    employees: 1200,
    founded: 2010,
  },
  {
    id: 4,
    name: "FinanceHub Group",
    location: "New York, NY",
    industry: "Finance",
    employees: 800,
    founded: 2012,
  },
  {
    id: 5,
    name: "EduLearn Platform",
    location: "Seattle, WA",
    industry: "Education",
    employees: 150,
    founded: 2019,
  },
  {
    id: 6,
    name: "FoodChain Logistics",
    location: "Chicago, IL",
    industry: "Logistics",
    employees: 600,
    founded: 2014,
  },
  {
    id: 7,
    name: "CloudNet Systems",
    location: "San Francisco, CA",
    industry: "Technology",
    employees: 450,
    founded: 2016,
  },
  {
    id: 8,
    name: "RetailMax Corporation",
    location: "Dallas, TX",
    industry: "Retail",
    employees: 2000,
    founded: 2008,
  },
  {
    id: 9,
    name: "BioTech Innovations",
    location: "Boston, MA",
    industry: "Healthcare",
    employees: 300,
    founded: 2017,
  },
  {
    id: 10,
    name: "AutoDrive Motors",
    location: "Detroit, MI",
    industry: "Automotive",
    employees: 1500,
    founded: 2011,
  },
  {
    id: 11,
    name: "MediaVision Studios",
    location: "Los Angeles, CA",
    industry: "Media",
    employees: 400,
    founded: 2013,
  },
  {
    id: 12,
    name: "CyberGuard Security",
    location: "Seattle, WA",
    industry: "Technology",
    employees: 200,
    founded: 2020,
  },
  {
    id: 13,
    name: "AgriGrow Farms",
    location: "Des Moines, IA",
    industry: "Agriculture",
    employees: 180,
    founded: 2015,
  },
  {
    id: 14,
    name: "PropTech Realty",
    location: "Miami, FL",
    industry: "Real Estate",
    employees: 120,
    founded: 2018,
  },
  {
    id: 15,
    name: "TravelEase Booking",
    location: "Austin, TX",
    industry: "Travel",
    employees: 220,
    founded: 2019,
  },
];
const App = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setCompanies(mockCompanies);
      setLoading(false);
    }, 800);
  }, []);

  const industries = useMemo(() => {
    return ["all", ...new Set(companies.map((c) => c.industry))];
  }, [companies]);

  const locations = useMemo(() => {
    return ["all", ...new Set(companies.map((c) => c.location))];
  }, [location]);

  const filteredCompanies = useMemo(() => {
    let filtered = companies.filter((company) => {
      const matchSearch =
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.location.toLowerCase().includes(searchTerm.toLowerCase());
      const metchIndustry =
        selectedIndustry === "all" || company.industry === selectedIndustry;
      const matchLocation =
        selectedLocation === "all" || company.location === selectedLocation;
      return matchSearch && matchLocation && metchIndustry;
    });

    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (typeof aValue === "string") {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
      
    });
    return filtered;
  }, [
    companies,
    searchTerm,
    selectedIndustry,
    selectedLocation,
    sortBy,
    sortOrder,
  ]);
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };
  const totalPage = Math.ceil(filteredCompanies.length / itemsPerPage);
  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedIndustry, selectedLocation]);

  if (loading) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="mt-4 text-slate-600 font-medium">Loading companies...</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gradient-to-br flex items-center justify-center">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl">Company Directory</h1>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-300 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-blue-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute lef-3 top-1/3 w-5 h-5 text-blue-400" />
              <input
                type="text"
                id="search"
                placeholder="Search Companies"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-blue-400 rounded-lg focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="px-4 py-2.5 border border-blue-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              {industries.map((industry) => (
                <option value={industry} key={industry}>
                  {industry === "all" ? "All Industries" : industry}
                </option>
              ))}
            </select>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-4 py-2.5 border border-blue-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              {locations.map((location) => (
                <option value={location} key={location}>
                  {location === "all" ? "All Locations" : location}
                </option>
              ))}
            </select>
          </div>
        </div>
        {filteredCompanies.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-blue-300 p-12 text-center">
            <Building className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              No companies found.
            </h3>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-blue-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th
                      onClick={() => handleSort("name")}
                      className="px-6 py-4 text-left text-sm font-semibold text-blue-700 cursor-pointer hover:bg-blue-300"
                    >
                      <div className="flex items-center gap-3">
                        Company Name
                      </div>
                    </th>
                    <th
                      onClick={() => handleSort("industry")}
                      className="px-6 py-4 text-left text-sm font-semibold text-blue-700 cursor-pointer hover:bg-blue-300"
                    >
                      <div className="flex items-center gap-3">Industry</div>
                    </th>
                    <th
                      onClick={() => handleSort("location")}
                      className="px-6 py-4 text-left text-sm font-semibold text-blue-700 cursor-pointer hover:bg-blue-300"
                    >
                      <div className="flex items-center gap-3">Location</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-800">
                  {paginatedCompanies.map((company) => (
                    <tr key={company.id} className="hover:bg-blue-200">
                      <td className="px-6 py-4">
                        <div className="font-medium text-black">
                          {company.name}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-black">
                          {company.industry}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-black">
                          {company.location}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {totalPage > 1 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            >
              PRevious
            </button>

            {Array.from({ length: totalPage }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white"
                    : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPage))
              }
              disabled={currentPage === totalPage}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
