import React, { useState, useEffect } from 'react'
import { 
    User, 
    Users, 
    MessageSquare, 
    Bell, 
    Edit3,
    Menu,
    X,
    Award,
    Briefcase,
    Code,
    Certificate,
    Heart,
    ExternalLink,
    Github,
    Calendar,
    MapPin,
    Star
} from 'lucide-react'
import { Button } from '../frontend/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../frontend/src/components/ui/card'
import { Badge } from '../frontend/src/components/ui/badge'
import Navbar from '../frontend/src/components/shared/NavbarNew'

const LinkFolio = () => {
    const [activeTab, setActiveTab] = useState('Portfolio')
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isAnimating, setIsAnimating] = useState(false)
    const [userProfile, setUserProfile] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    // Mock user data
    const user = {
        fullname: 'Arjun Sharma',
        email: 'arjun@jssate.ac.in',
        role: 'student',
        profile: {
            profilePhoto: null,
            bio: 'Computer Science Student at JSSATE'
        }
    }

    // Mock data for Edit Portfolio sections
    const experienceData = [
        {
            id: 1,
            company: 'TechCorp Solutions',
            role: 'Software Development Intern',
            duration: 'Jun 2024 - Aug 2024',
            description: 'Developed full-stack web applications using React and Node.js. Collaborated with senior developers on feature implementation and bug fixes.'
        },
        {
            id: 2,
            company: 'StartupXYZ',
            role: 'Frontend Developer Intern',
            duration: 'Dec 2023 - Feb 2024',
            description: 'Built responsive user interfaces and improved user experience. Worked with modern JavaScript frameworks and CSS preprocessors.'
        }
    ]

    const projectsData = [
        {
            id: 1,
            title: 'E-Commerce Platform',
            description: 'Full-stack e-commerce application with user authentication, payment integration, and admin dashboard.',
            techStack: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
            githubLink: 'https://github.com/arjun/ecommerce-platform',
            demoLink: 'https://ecommerce-demo.vercel.app'
        },
        {
            id: 2,
            title: 'Task Management App',
            description: 'Collaborative task management tool with real-time updates and team collaboration features.',
            techStack: ['React', 'Socket.io', 'Express', 'PostgreSQL'],
            githubLink: 'https://github.com/arjun/task-manager',
            demoLink: null
        },
        {
            id: 3,
            title: 'Weather Dashboard',
            description: 'Real-time weather application with location-based forecasts and interactive charts.',
            techStack: ['Vue.js', 'Chart.js', 'Weather API'],
            githubLink: 'https://github.com/arjun/weather-dashboard',
            demoLink: 'https://weather-app.netlify.app'
        }
    ]

    const certificationsData = [
        {
            id: 1,
            name: 'AWS Certified Cloud Practitioner',
            issuer: 'Amazon Web Services',
            date: 'Sep 2024',
            credentialId: 'AWS-CCP-123456',
            viewLink: 'https://aws.amazon.com/verification'
        },
        {
            id: 2,
            name: 'Google Cloud Professional Developer',
            issuer: 'Google Cloud',
            date: 'Jul 2024',
            credentialId: 'GCP-PD-789012',
            viewLink: 'https://cloud.google.com/certification'
        },
        {
            id: 3,
            name: 'React Developer Certification',
            issuer: 'Meta',
            date: 'May 2024',
            credentialId: 'META-REACT-345678',
            viewLink: 'https://meta.com/certifications'
        }
    ]

    const hobbiesData = [
        { id: 1, name: 'Photography', icon: '📸' },
        { id: 2, name: 'Blogging', icon: '✍️' },
        { id: 3, name: 'Hackathons', icon: '💻' },
        { id: 4, name: 'Chess', icon: '♟️' },
        { id: 5, name: 'Gaming', icon: '🎮' },
        { id: 6, name: 'Cooking', icon: '👨‍🍳' }
    ]

    const skillsData = [
        'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'HTML/CSS', 
        'MongoDB', 'PostgreSQL', 'Git', 'AWS', 'Docker', 'TypeScript'
    ]

    const interestedJobsData = [
        'Software Engineer', 'Full Stack Developer', 'Frontend Developer', 
        'Backend Developer', 'DevOps Engineer', 'Product Manager'
    ]

    const sidebarTabs = [
        { id: 'Portfolio', icon: User, label: 'Portfolio' },
        { id: 'AlumniLink', icon: Users, label: 'AlumniLink' },
        { id: 'Messaging', icon: MessageSquare, label: 'Messaging' },
        { id: 'Notification', icon: Bell, label: 'Notification' },
        { id: 'Edit Portfolio', icon: Edit3, label: 'Edit Portfolio' }
    ]

    const logoutHandler = () => {
        // Mock logout functionality
        console.log('Logout clicked')
    }

    // Load user profile data
    useEffect(() => {
        const loadUserProfile = () => {
            try {
                const savedProfile = localStorage.getItem('linkfolioProfile')
                if (savedProfile) {
                    const profileData = JSON.parse(savedProfile)
                    setUserProfile(profileData)
                }
            } catch (error) {
                console.error('Error loading profile:', error)
            } finally {
                setIsLoading(false)
            }
        }

        loadUserProfile()
    }, [])

    // Animation effect
    useEffect(() => {
        setIsAnimating(true)
        const timer = setTimeout(() => {
            setIsAnimating(false)
        }, 100)
        return () => clearTimeout(timer)
    }, [activeTab])

    return (
        <div className="min-h-screen bg-white">
            {/* Navbar */}
            <nav className='bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50 shadow-sm'>
                <div className='flex items-center justify-between mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16'>
                    {/* Logo */}
                    <div className='flex items-center'>
                        <div className='flex items-center space-x-3'>
                            <img 
                                src="/jss logo.png" 
                                alt="JSS Academy of Technical Education Logo" 
                                className='h-12 w-auto object-contain'
                            />
                            <div className='flex flex-col'>
                                <h1 className='text-2xl font-bold bg-gradient-to-r from-red-700 to-red-900 bg-clip-text text-transparent'>
                                    LinkFolio
                                </h1>
                                <span className='text-xs text-gray-600 font-medium'>JSSATE Bengaluru</span>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className='hidden md:flex items-center gap-8'>
                        <ul className='flex font-medium items-center gap-6'>
                            <li>
                                <a href="/" className='flex items-center gap-2 text-gray-700 hover:text-red-700 transition-colors px-3 py-2 rounded-lg hover:bg-red-50'>
                                    <Home className='w-4 h-4' />
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="/browse" className='flex items-center gap-2 text-gray-700 hover:text-red-700 transition-colors px-3 py-2 rounded-lg hover:bg-red-50'>
                                    <Search className='w-4 h-4' />
                                    Browse
                                </a>
                            </li>
                            <li>
                                <a href="/login" className='text-gray-700 hover:text-red-700 transition-colors px-3 py-2 rounded-lg hover:bg-red-50'>
                                    Login
                                </a>
                            </li>
                            <li>
                                <a href="/signup" className='bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200'>
                                    Sign Up
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Mobile menu button */}
                    <div className='md:hidden'>
                        <button 
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className='p-2 text-gray-700 hover:text-red-600 transition-colors'
                        >
                            {isMobileMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className='md:hidden bg-white border-t border-gray-100'>
                        <div className='px-4 py-4 space-y-2'>
                            <a href="/" className='flex items-center gap-2 text-gray-700 hover:text-red-700 transition-colors px-3 py-2 rounded-lg hover:bg-red-50'>
                                <Home className='w-4 h-4' />
                                Home
                            </a>
                            <a href="/browse" className='flex items-center gap-2 text-gray-700 hover:text-red-700 transition-colors px-3 py-2 rounded-lg hover:bg-red-50'>
                                <Search className='w-4 h-4' />
                                Browse
                            </a>
                            <a href="/login" className='text-gray-700 hover:text-red-700 transition-colors px-3 py-2 rounded-lg hover:bg-red-50'>
                                Login
                            </a>
                            <a href="/signup" className='bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200'>
                                Sign Up
                            </a>
                        </div>
                    </div>
                )}
            </nav>

            <div className="flex">
                {/* Sidebar */}
                <div className={`${isSidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300 bg-white border-r border-gray-200 min-h-screen sticky top-16`}>
                    <div className="p-4">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between mb-6">
                            {isSidebarOpen && (
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-700 rounded-lg flex items-center justify-center">
                                        <span className="text-white font-bold text-sm">LF</span>
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">LinkFolio</h2>
                                </div>
                            )}
                            <button
                                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                            </button>
                        </div>

                        {/* Navigation Tabs */}
                        <nav className="space-y-2">
                            {sidebarTabs.map((tab) => {
                                const Icon = tab.icon
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                                            activeTab === tab.id
                                                ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md'
                                                : 'text-gray-700 hover:bg-gray-100 hover:text-red-700'
                                        }`}
                                    >
                                        <Icon className="w-5 h-5 flex-shrink-0" />
                                        {isSidebarOpen && (
                                            <span className="font-medium">{tab.label}</span>
                                        )}
                                    </button>
                                )
                            })}
                        </nav>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1">
                    <div className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 min-h-screen">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                            {/* Portfolio Content */}
                            {activeTab === 'Portfolio' && (
                                <div className={`space-y-8 transition-all duration-500 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                                    {isLoading ? (
                                        <div className="flex items-center justify-center py-12">
                                            <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                                            <span className="ml-3 text-gray-600">Loading your portfolio...</span>
                                        </div>
                                    ) : userProfile ? (
                                        <>
                                            {/* Header Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-12">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight">
                                                            {userProfile.firstName}
                                                            <span className="block bg-gradient-to-r from-red-700 to-red-900 bg-clip-text text-transparent">
                                                                {userProfile.lastName}
                                                            </span>
                                                        </h1>
                                                        <div className="flex flex-wrap items-center gap-6 text-gray-600 text-lg">
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-xl">📞</span>
                                                                <span>{userProfile.phone}</span>
                                                            </div>
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-xl">✉️</span>
                                                                <span>{userProfile.email}</span>
                                                            </div>
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-xl">📍</span>
                                                                <span>{userProfile.location}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="ml-12">
                                                        {userProfile.profilePicture?.preview ? (
                                                            <img
                                                                src={userProfile.profilePicture.preview}
                                                                alt="Profile"
                                                                className="w-48 h-48 rounded-full object-cover border-4 border-red-200 shadow-lg"
                                                            />
                                                        ) : (
                                                            <div className="w-48 h-48 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center overflow-hidden border-4 border-red-200 shadow-lg">
                                                                <span className="text-6xl font-bold text-red-700">
                                                                    {userProfile.firstName?.[0]}{userProfile.lastName?.[0]}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Objective Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Objective</h2>
                                                <p className="text-gray-700 leading-relaxed">
                                                    {userProfile.objective}
                                                </p>
                                            </div>

                                            {/* Education Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Education</h2>
                                                <div className="space-y-6">
                                                    {userProfile.education?.map((edu, index) => (
                                                        <div key={index} className="border-l-4 border-red-500 pl-6">
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <h3 className="text-xl font-semibold text-gray-900">{edu.level}</h3>
                                                                {edu.grade && (
                                                                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{edu.grade}</span>
                                                                )}
                                                            </div>
                                                            <p className="text-lg font-medium text-gray-700 mb-1">{edu.institution}</p>
                                                            <p className="text-gray-600">
                                                                {edu.degree}
                                                                {edu.startYear && edu.endYear && ` • ${edu.startYear} - ${edu.endYear}`}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="w-24 h-24 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                                <span className="text-4xl">👤</span>
                                            </div>
                                            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Profile Found</h2>
                                            <p className="text-gray-600 text-lg mb-6">
                                                Please complete your profile setup to view your portfolio.
                                            </p>
                                            <a 
                                                href="/profile-setup"
                                                className="bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200"
                                            >
                                                Setup Profile
                                            </a>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Edit Portfolio Content */}
                            {activeTab === 'Edit Portfolio' && (
                                <div className={`space-y-8 transition-all duration-500 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                                    {isLoading ? (
                                        <div className="flex items-center justify-center py-12">
                                            <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                                            <span className="ml-3 text-gray-600">Loading your portfolio...</span>
                                        </div>
                                    ) : userProfile ? (
                                        <>
                                            {/* Header Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-12">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight">
                                                            {userProfile.firstName}
                                                            <span className="block bg-gradient-to-r from-red-700 to-red-900 bg-clip-text text-transparent">
                                                                {userProfile.lastName}
                                                            </span>
                                                        </h1>
                                                        <div className="flex flex-wrap items-center gap-6 text-gray-600 text-lg">
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-xl">📞</span>
                                                                <span>{userProfile.phone}</span>
                                                            </div>
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-xl">✉️</span>
                                                                <span>{userProfile.email}</span>
                                                            </div>
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-xl">📍</span>
                                                                <span>{userProfile.location}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="ml-12">
                                                        {userProfile.profilePicture?.preview ? (
                                                            <img
                                                                src={userProfile.profilePicture.preview}
                                                                alt="Profile"
                                                                className="w-48 h-48 rounded-full object-cover border-4 border-red-200 shadow-lg"
                                                            />
                                                        ) : (
                                                            <div className="w-48 h-48 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center overflow-hidden border-4 border-red-200 shadow-lg">
                                                                <span className="text-6xl font-bold text-red-700">
                                                                    {userProfile.firstName?.[0]}{userProfile.lastName?.[0]}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Objective Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Objective</h2>
                                                <p className="text-gray-700 leading-relaxed">
                                                    {userProfile.objective}
                                                </p>
                                            </div>

                                            {/* Education Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Education</h2>
                                                <div className="space-y-6">
                                                    {userProfile.education?.map((edu, index) => (
                                                        <div key={index} className="border-l-4 border-red-500 pl-6">
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <h3 className="text-xl font-semibold text-gray-900">{edu.level}</h3>
                                                                {edu.grade && (
                                                                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{edu.grade}</span>
                                                                )}
                                                            </div>
                                                            <p className="text-lg font-medium text-gray-700 mb-1">{edu.institution}</p>
                                                            <p className="text-gray-600">
                                                                {edu.degree}
                                                                {edu.startYear && edu.endYear && ` • ${edu.startYear} - ${edu.endYear}`}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                    {/* Two Column Layout */}
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                        {/* Left Column - Main Content (2/3 width) */}
                                        <div className="lg:col-span-2 space-y-8">
                                            {/* Experience Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                                                <div className="flex items-center gap-3 mb-6">
                                                    <Briefcase className="w-6 h-6 text-red-600" />
                                                    <h2 className="text-2xl font-bold text-gray-900">Experience</h2>
                                                </div>
                                                <div className="space-y-6">
                                                    {userProfile.experience?.map((exp, index) => (
                                                        <div key={exp.id} className={`border-l-4 border-red-500 pl-6 transition-all duration-500 delay-${index * 100} ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                                                            <div className="flex items-center justify-between mb-2">
                                                                <h3 className="text-xl font-semibold text-gray-900">{exp.role}</h3>
                                                                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                                                    {exp.startDate} - {exp.endDate || 'Present'}
                                                                </span>
                                                            </div>
                                                            <p className="text-lg font-medium text-red-700 mb-2">{exp.company}</p>
                                                            <p className="text-gray-600">{exp.description}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Projects Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                                                <div className="flex items-center gap-3 mb-6">
                                                    <Code className="w-6 h-6 text-red-600" />
                                                    <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
                                                </div>
                                                <div className="space-y-6">
                                                    {userProfile.projects?.map((project, index) => (
                                                        <div key={project.id} className={`border border-gray-200 rounded-lg p-6 hover:shadow-md transition-all duration-300 delay-${index * 100} ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                                                            <div className="flex items-start justify-between mb-3">
                                                                <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                                                                <div className="flex gap-2">
                                                                    {project.githubLink && (
                                                                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-600 transition-colors">
                                                                            <Github className="w-5 h-5" />
                                                                        </a>
                                                                    )}
                                                                    {project.demoLink && (
                                                                        <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-600 transition-colors">
                                                                            <ExternalLink className="w-5 h-5" />
                                                                        </a>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <p className="text-gray-600 mb-4">{project.description}</p>
                                                            <div className="flex flex-wrap gap-2">
                                                                {project.techStack?.map((tech, techIndex) => (
                                                                    <span key={techIndex} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                                                                        {tech}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Certifications Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                                                <div className="flex items-center gap-3 mb-6">
                                                    <Certificate className="w-6 h-6 text-red-600" />
                                                    <h2 className="text-2xl font-bold text-gray-900">Certifications</h2>
                                                </div>
                                                <div className="space-y-4">
                                                    {userProfile.certifications?.map((cert, index) => (
                                                        <div key={cert.id} className={`border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-300 delay-${index * 100} ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex-1">
                                                                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{cert.name}</h3>
                                                                    <p className="text-gray-600 mb-1">{cert.issuer}</p>
                                                                    <div className="flex items-center gap-4 text-sm text-gray-500">
                                                                        <span className="flex items-center gap-1">
                                                                            <Calendar className="w-4 h-4" />
                                                                            {cert.date}
                                                                        </span>
                                                                        {cert.credentialId && <span>ID: {cert.credentialId}</span>}
                                                                    </div>
                                                                </div>
                                                                {cert.viewLink && (
                                                                    <a href={cert.viewLink} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 transition-colors">
                                                                        <ExternalLink className="w-5 h-5" />
                                                                    </a>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Hobbies Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                                                <div className="flex items-center gap-3 mb-6">
                                                    <Heart className="w-6 h-6 text-red-600" />
                                                    <h2 className="text-2xl font-bold text-gray-900">Hobbies & Interests</h2>
                                                </div>
                                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                    {userProfile.hobbies?.map((hobby, index) => (
                                                        <div key={index} className={`flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-red-50 transition-all duration-300 delay-${index * 50} ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                                                            <span className="text-2xl">🎯</span>
                                                            <span className="font-medium text-gray-700">{hobby}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Column - Sidebar (1/3 width) */}
                                        <div className="space-y-8">
                                            {/* Skills Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6">
                                                <div className="flex items-center gap-3 mb-6">
                                                    <Star className="w-6 h-6 text-red-600" />
                                                    <h2 className="text-xl font-bold text-gray-900">Skills</h2>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {userProfile.skills?.map((skill, index) => (
                                                        <span key={index} className={`bg-gradient-to-r from-red-100 to-red-200 text-red-700 px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 delay-${index * 50} ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Interested Jobs Section */}
                                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6">
                                                <div className="flex items-center gap-3 mb-6">
                                                    <Briefcase className="w-6 h-6 text-red-600" />
                                                    <h2 className="text-xl font-bold text-gray-900">Interested Jobs</h2>
                                                </div>
                                                <div className="space-y-3">
                                                    {userProfile.interestedJobs?.map((job, index) => (
                                                        <div key={index} className={`flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-red-50 transition-all duration-300 delay-${index * 50} ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                                                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                                            <span className="font-medium text-gray-700">{job}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                        </>
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="w-24 h-24 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                                <span className="text-4xl">👤</span>
                                            </div>
                                            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Profile Found</h2>
                                            <p className="text-gray-600 text-lg mb-6">
                                                Please complete your profile setup to view your portfolio.
                                            </p>
                                            <a 
                                                href="/profile-setup"
                                                className="bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200"
                                            >
                                                Setup Profile
                                            </a>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Other Tabs Content */}
                            {activeTab !== 'Portfolio' && activeTab !== 'Edit Portfolio' && (
                                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                                    <div className="text-center py-12">
                                        <div className="w-24 h-24 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <span className="text-4xl">🎯</span>
                                        </div>
                                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                            {activeTab} Workspace
                                        </h2>
                                        <p className="text-gray-600 text-lg mb-6">
                                            This is where your {activeTab.toLowerCase()} content will be displayed.
                                        </p>
                                        <div className="flex flex-wrap justify-center gap-3">
                                            <Badge className="bg-red-100 text-red-700 px-3 py-1">
                                                Coming Soon
                                            </Badge>
                                            <Badge className="bg-blue-100 text-blue-700 px-3 py-1">
                                                Under Development
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LinkFolio
