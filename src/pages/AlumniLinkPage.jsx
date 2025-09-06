import React, { useState, useEffect } from 'react'
import { 
    Search, 
    Filter, 
    MapPin, 
    Briefcase, 
    GraduationCap, 
    Calendar,
    Users,
    MessageCircle,
    Star,
    ExternalLink
} from 'lucide-react'

const AlumniLinkPage = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedFilter, setSelectedFilter] = useState('all')
    const [alumniData, setAlumniData] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    // Mock alumni data
    const mockAlumni = [
        {
            id: 1,
            name: 'Priya Sharma',
            batch: '2020',
            branch: 'Computer Science',
            currentRole: 'Software Engineer',
            company: 'Google',
            location: 'Bangalore, India',
            profilePicture: null,
            skills: ['React', 'Node.js', 'Python', 'Machine Learning'],
            connections: 150,
            isOnline: true,
            lastActive: '2 minutes ago'
        },
        {
            id: 2,
            name: 'Rajesh Kumar',
            batch: '2019',
            branch: 'Electronics',
            currentRole: 'Product Manager',
            company: 'Microsoft',
            location: 'Hyderabad, India',
            profilePicture: null,
            skills: ['Product Management', 'Agile', 'Data Analysis'],
            connections: 200,
            isOnline: false,
            lastActive: '1 hour ago'
        },
        {
            id: 3,
            name: 'Anita Singh',
            batch: '2021',
            branch: 'Mechanical',
            currentRole: 'Design Engineer',
            company: 'Tesla',
            location: 'California, USA',
            profilePicture: null,
            skills: ['CAD', 'SolidWorks', 'Project Management'],
            connections: 75,
            isOnline: true,
            lastActive: '5 minutes ago'
        },
        {
            id: 4,
            name: 'Vikram Patel',
            batch: '2018',
            branch: 'Civil',
            currentRole: 'Senior Architect',
            company: 'Infosys',
            location: 'Mumbai, India',
            profilePicture: null,
            skills: ['Architecture', 'Construction', 'Team Leadership'],
            connections: 300,
            isOnline: false,
            lastActive: '3 hours ago'
        }
    ]

    useEffect(() => {
        // Simulate loading
        setTimeout(() => {
            setAlumniData(mockAlumni)
            setIsLoading(false)
        }, 1000)
    }, [])

    const filteredAlumni = alumniData.filter(alumni => {
        const matchesSearch = alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            alumni.branch.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            alumni.currentRole.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            alumni.company.toLowerCase().includes(searchTerm.toLowerCase())
        
        const matchesFilter = selectedFilter === 'all' || 
                            (selectedFilter === 'online' && alumni.isOnline) ||
                            (selectedFilter === 'same-batch' && alumni.batch === '2020') // Example: same batch as current user
        
        return matchesSearch && matchesFilter
    })

    const handleConnect = (alumniId) => {
        // Handle connection request
        console.log('Connecting to alumni:', alumniId)
        // In real app, this would send a connection request
    }

    const handleMessage = (alumniId) => {
        // Handle direct message
        console.log('Messaging alumni:', alumniId)
        // In real app, this would open chat window
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-3 text-gray-600">Loading alumni network...</span>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Alumni Network</h1>
                        <p className="text-gray-600">Connect with fellow JSSATE graduates and expand your professional network</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-gray-600">
                            <Users className="w-5 h-5" />
                            <span className="font-medium">{alumniData.length} Alumni</span>
                        </div>
                        <div className="flex items-center gap-2 text-green-600">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="font-medium">{alumniData.filter(a => a.isOnline).length} Online</span>
                        </div>
                    </div>
                </div>

                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by name, branch, role, or company..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <select
                            value={selectedFilter}
                            onChange={(e) => setSelectedFilter(e.target.value)}
                            className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none bg-white"
                        >
                            <option value="all">All Alumni</option>
                            <option value="online">Online Now</option>
                            <option value="same-batch">Same Batch</option>
                            <option value="same-branch">Same Branch</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Alumni Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAlumni.map((alumni) => (
                    <div key={alumni.id} className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                        {/* Profile Header */}
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center relative">
                                    <span className="text-lg font-bold text-red-700">
                                        {alumni.name.split(' ').map(n => n[0]).join('')}
                                    </span>
                                    {alumni.isOnline && (
                                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">{alumni.name}</h3>
                                    <p className="text-sm text-gray-600">{alumni.batch} • {alumni.branch}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="flex items-center gap-1 text-gray-500 text-sm">
                                    <Users className="w-4 h-4" />
                                    <span>{alumni.connections}</span>
                                </div>
                                <p className="text-xs text-gray-400">{alumni.lastActive}</p>
                            </div>
                        </div>

                        {/* Current Role */}
                        <div className="mb-4">
                            <div className="flex items-center gap-2 mb-1">
                                <Briefcase className="w-4 h-4 text-red-600" />
                                <span className="font-medium text-gray-900">{alumni.currentRole}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600 text-sm">
                                <span>{alumni.company}</span>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    <span>{alumni.location}</span>
                                </div>
                            </div>
                        </div>

                        {/* Skills */}
                        <div className="mb-4">
                            <div className="flex flex-wrap gap-1">
                                {alumni.skills.slice(0, 3).map((skill, index) => (
                                    <span key={index} className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
                                        {skill}
                                    </span>
                                ))}
                                {alumni.skills.length > 3 && (
                                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                                        +{alumni.skills.length - 3}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                            <button
                                onClick={() => handleConnect(alumni.id)}
                                className="flex-1 bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2"
                            >
                                <Users className="w-4 h-4" />
                                Connect
                            </button>
                            <button
                                onClick={() => handleMessage(alumni.id)}
                                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center"
                            >
                                <MessageCircle className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Results */}
            {filteredAlumni.length === 0 && (
                <div className="text-center py-12">
                    <div className="w-24 h-24 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Users className="w-12 h-12 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Alumni Found</h3>
                    <p className="text-gray-600 mb-4">Try adjusting your search criteria or filters</p>
                    <button
                        onClick={() => {
                            setSearchTerm('')
                            setSelectedFilter('all')
                        }}
                        className="bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200"
                    >
                        Clear Filters
                    </button>
                </div>
            )}
        </div>
    )
}

export default AlumniLinkPage
