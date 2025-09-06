import React, { useState, useEffect } from 'react'
import { 
    User, 
    Mail, 
    Phone, 
    MapPin, 
    ArrowLeft,
    Save,
    Plus,
    Trash2,
    Briefcase,
    Code,
    Certificate,
    Heart,
    Star,
    GraduationCap,
    FileText,
    Calendar,
    ExternalLink,
    Github,
    AlertCircle,
    CheckCircle,
    Upload,
    Camera,
    X
} from 'lucide-react'

const ProfileSetup = () => {
    const [currentStep, setCurrentStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isAnimating, setIsAnimating] = useState(false)
    const [errors, setErrors] = useState({})

    // Form data state
    const [formData, setFormData] = useState({
        // Personal Information
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        location: '',
        objective: '',
        
        // Education
        education: [
            {
                id: 1,
                level: 'Engineering',
                institution: '',
                degree: '',
                startYear: '',
                endYear: '',
                grade: '',
                stream: ''
            }
        ],
        
        // Experience
        experience: [
            {
                id: 1,
                company: '',
                role: '',
                startDate: '',
                endDate: '',
                description: ''
            }
        ],
        
        // Projects
        projects: [
            {
                id: 1,
                title: '',
                description: '',
                techStack: [],
                githubLink: '',
                demoLink: ''
            }
        ],
        
        // Certifications
        certifications: [
            {
                id: 1,
                name: '',
                issuer: '',
                date: '',
                credentialId: '',
                viewLink: ''
            }
        ],
        
        // Skills
        skills: [],
        
        // Hobbies
        hobbies: [],
        
        // Interested Jobs
        interestedJobs: []
    })

    const [newSkill, setNewSkill] = useState('')
    const [newHobby, setNewHobby] = useState('')
    const [newJob, setNewJob] = useState('')
    const [profilePicture, setProfilePicture] = useState(null)
    const [profilePicturePreview, setProfilePicturePreview] = useState(null)

    // Animation effect
    useEffect(() => {
        setIsAnimating(true)
        const timer = setTimeout(() => {
            setIsAnimating(false)
        }, 100)
        return () => clearTimeout(timer)
    }, [currentStep])

    const handleInputChange = (section, field, value, index = null) => {
        setFormData(prev => {
            if (index !== null) {
                // For array fields
                const newArray = [...prev[section]]
                newArray[index] = { ...newArray[index], [field]: value }
                return { ...prev, [section]: newArray }
            } else {
                // For single fields
                return { ...prev, [section]: { ...prev[section], [field]: value } }
            }
        })
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const addArrayItem = (section, template) => {
        setFormData(prev => ({
            ...prev,
            [section]: [...prev[section], { ...template, id: Date.now() }]
        }))
    }

    const removeArrayItem = (section, id) => {
        setFormData(prev => ({
            ...prev,
            [section]: prev[section].filter(item => item.id !== id)
        }))
    }

    const addSkill = () => {
        if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
            setFormData(prev => ({
                ...prev,
                skills: [...prev.skills, newSkill.trim()]
            }))
            setNewSkill('')
        }
    }

    const removeSkill = (skillToRemove) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter(skill => skill !== skillToRemove)
        }))
    }

    const addHobby = () => {
        if (newHobby.trim() && !formData.hobbies.includes(newHobby.trim())) {
            setFormData(prev => ({
                ...prev,
                hobbies: [...prev.hobbies, newHobby.trim()]
            }))
            setNewHobby('')
        }
    }

    const removeHobby = (hobbyToRemove) => {
        setFormData(prev => ({
            ...prev,
            hobbies: prev.hobbies.filter(hobby => hobby !== hobbyToRemove)
        }))
    }

    const addJob = () => {
        if (newJob.trim() && !formData.interestedJobs.includes(newJob.trim())) {
            setFormData(prev => ({
                ...prev,
                interestedJobs: [...prev.interestedJobs, newJob.trim()]
            }))
            setNewJob('')
        }
    }

    const removeJob = (jobToRemove) => {
        setFormData(prev => ({
            ...prev,
            interestedJobs: prev.interestedJobs.filter(job => job !== jobToRemove)
        }))
    }

    const handleProfilePictureChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                setErrors(prev => ({ ...prev, profilePicture: 'Please select a valid image file' }))
                return
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                setErrors(prev => ({ ...prev, profilePicture: 'Image size should be less than 5MB' }))
                return
            }
            
            setProfilePicture(file)
            
            // Create preview URL
            const reader = new FileReader()
            reader.onload = (e) => {
                setProfilePicturePreview(e.target.result)
            }
            reader.readAsDataURL(file)
            
            // Clear any previous errors
            if (errors.profilePicture) {
                setErrors(prev => ({ ...prev, profilePicture: '' }))
            }
        }
    }

    const removeProfilePicture = () => {
        setProfilePicture(null)
        setProfilePicturePreview(null)
        // Reset file input
        const fileInput = document.getElementById('profilePicture')
        if (fileInput) {
            fileInput.value = ''
        }
    }

    const validateStep = (step) => {
        const newErrors = {}
        
        switch (step) {
            case 1: // Personal Information
                if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
                if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
                if (!formData.email.trim()) newErrors.email = 'Email is required'
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email'
                if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
                if (!formData.location.trim()) newErrors.location = 'Location is required'
                if (!formData.objective.trim()) newErrors.objective = 'Objective is required'
                break
            case 2: // Education
                formData.education.forEach((edu, index) => {
                    if (!edu.level.trim()) newErrors[`education_${index}_level`] = 'Education level is required'
                    if (!edu.institution.trim()) newErrors[`education_${index}_institution`] = 'Institution is required'
                    if (!edu.degree.trim()) newErrors[`education_${index}_degree`] = 'Degree is required'
                })
                break
            case 3: // Experience
                formData.experience.forEach((exp, index) => {
                    if (!exp.company.trim()) newErrors[`experience_${index}_company`] = 'Company name is required'
                    if (!exp.role.trim()) newErrors[`experience_${index}_role`] = 'Role is required'
                })
                break
            case 4: // Projects
                formData.projects.forEach((project, index) => {
                    if (!project.title.trim()) newErrors[`project_${index}_title`] = 'Project title is required'
                    if (!project.description.trim()) newErrors[`project_${index}_description`] = 'Project description is required'
                })
                break
            case 5: // Certifications
                formData.certifications.forEach((cert, index) => {
                    if (!cert.name.trim()) newErrors[`cert_${index}_name`] = 'Certification name is required'
                    if (!cert.issuer.trim()) newErrors[`cert_${index}_issuer`] = 'Issuer is required'
                })
                break
        }
        
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const nextStep = () => {
        if (validateStep(currentStep)) {
            setCurrentStep(prev => Math.min(prev + 1, 6))
        }
    }

    const prevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        if (!validateStep(currentStep)) {
            return
        }

        setIsSubmitting(true)
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000))
            
            // Prepare data with profile picture
            const profileData = {
                ...formData,
                profilePicture: profilePicture ? {
                    file: profilePicture,
                    preview: profilePicturePreview
                } : null
            }
            
            // Save to localStorage for demo purposes
            localStorage.setItem('linkfolioProfile', JSON.stringify(profileData))
            
            console.log('Profile saved successfully:', profileData)
            
            // Redirect to LinkFolio
            window.location.href = '/linkfolio'
            
        } catch (error) {
            console.error('Profile save error:', error)
            setErrors({ general: 'Something went wrong. Please try again.' })
        } finally {
            setIsSubmitting(false)
        }
    }

    const steps = [
        { number: 1, title: 'Personal Info', icon: User },
        { number: 2, title: 'Education', icon: GraduationCap },
        { number: 3, title: 'Experience', icon: Briefcase },
        { number: 4, title: 'Projects', icon: Code },
        { number: 5, title: 'Certifications', icon: Certificate },
        { number: 6, title: 'Skills & More', icon: Star }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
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

                    {/* Back to Home */}
                    <div className='flex items-center gap-4'>
                        <a 
                            href="/" 
                            className='flex items-center gap-2 text-gray-700 hover:text-red-700 transition-colors px-3 py-2 rounded-lg hover:bg-red-50'
                        >
                            <ArrowLeft className='w-4 h-4' />
                            Back to Home
                        </a>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-3xl font-bold text-white">LF</span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        Setup Your <span className="bg-gradient-to-r from-red-700 to-red-900 bg-clip-text text-transparent">Portfolio</span>
                    </h2>
                    <p className="text-gray-600">
                        Complete your profile to showcase your professional journey
                    </p>
                </div>

                {/* Progress Steps */}
                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-8">
                    <div className="flex items-center justify-between">
                        {steps.map((step, index) => {
                            const Icon = step.icon
                            const isActive = currentStep === step.number
                            const isCompleted = currentStep > step.number
                            
                            return (
                                <div key={step.number} className="flex items-center">
                                    <div className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-300 ${
                                        isActive 
                                            ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md' 
                                            : isCompleted
                                            ? 'bg-red-100 text-red-700'
                                            : 'text-gray-500'
                                    }`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                            isActive || isCompleted ? 'bg-white text-red-600' : 'bg-gray-200'
                                        }`}>
                                            {isCompleted ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                                        </div>
                                        <span className="font-medium hidden sm:block">{step.title}</span>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className={`w-8 h-0.5 mx-2 ${
                                            currentStep > step.number ? 'bg-red-500' : 'bg-gray-200'
                                        }`}></div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Form Content */}
                <div className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8 transition-all duration-500 ${
                    isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
                }`}>
                    {errors.general && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                            <span className="text-red-700">{errors.general}</span>
                        </div>
                    )}

                    {/* Step 1: Personal Information */}
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 mb-6">
                                <User className="w-6 h-6 text-red-600" />
                                <h3 className="text-2xl font-bold text-gray-900">Personal Information</h3>
                            </div>

                            {/* Profile Picture Upload Section */}
                            <div className="bg-gray-50 rounded-xl p-6 border-2 border-dashed border-gray-300 hover:border-red-400 transition-colors">
                                <div className="text-center">
                                    <div className="flex items-center justify-center mb-4">
                                        {profilePicturePreview ? (
                                            <div className="relative">
                                                <img
                                                    src={profilePicturePreview}
                                                    alt="Profile Preview"
                                                    className="w-32 h-32 rounded-full object-cover border-4 border-red-200 shadow-lg"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={removeProfilePicture}
                                                    className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700 transition-colors"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="w-32 h-32 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center border-4 border-red-200 shadow-lg">
                                                <Camera className="w-12 h-12 text-red-600" />
                                            </div>
                                        )}
                                    </div>
                                    
                                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Profile Picture</h4>
                                    <p className="text-gray-600 mb-4">Upload a professional photo of yourself</p>
                                    
                                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                        <label
                                            htmlFor="profilePicture"
                                            className="flex items-center gap-2 bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer"
                                        >
                                            <Upload className="w-5 h-5" />
                                            {profilePicturePreview ? 'Change Photo' : 'Upload Photo'}
                                        </label>
                                        
                                        {profilePicturePreview && (
                                            <button
                                                type="button"
                                                onClick={removeProfilePicture}
                                                className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-all duration-200"
                                            >
                                                <X className="w-5 h-5" />
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                    
                                    <input
                                        id="profilePicture"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleProfilePictureChange}
                                        className="hidden"
                                    />
                                    
                                    <p className="text-sm text-gray-500 mt-3">
                                        Recommended: Square image, max 5MB, JPG/PNG format
                                    </p>
                                    
                                    {errors.profilePicture && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center justify-center gap-1">
                                            <AlertCircle className="w-4 h-4" />
                                            {errors.profilePicture}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                                    <input
                                        type="text"
                                        value={formData.firstName}
                                        onChange={(e) => handleInputChange('', 'firstName', e.target.value)}
                                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                            errors.firstName ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                        }`}
                                        placeholder="Enter your first name"
                                    />
                                    {errors.firstName && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle className="w-4 h-4" />
                                            {errors.firstName}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                                    <input
                                        type="text"
                                        value={formData.lastName}
                                        onChange={(e) => handleInputChange('', 'lastName', e.target.value)}
                                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                            errors.lastName ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                        }`}
                                        placeholder="Enter your last name"
                                    />
                                    {errors.lastName && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle className="w-4 h-4" />
                                            {errors.lastName}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleInputChange('', 'email', e.target.value)}
                                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                            errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                        }`}
                                        placeholder="Enter your email"
                                    />
                                    {errors.email && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle className="w-4 h-4" />
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => handleInputChange('', 'phone', e.target.value)}
                                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                            errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                        }`}
                                        placeholder="Enter your phone number"
                                    />
                                    {errors.phone && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle className="w-4 h-4" />
                                            {errors.phone}
                                        </p>
                                    )}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                                    <input
                                        type="text"
                                        value={formData.location}
                                        onChange={(e) => handleInputChange('', 'location', e.target.value)}
                                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                            errors.location ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                        }`}
                                        placeholder="e.g., Bangalore, Karnataka - 560060"
                                    />
                                    {errors.location && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle className="w-4 h-4" />
                                            {errors.location}
                                        </p>
                                    )}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Objective *</label>
                                    <textarea
                                        value={formData.objective}
                                        onChange={(e) => handleInputChange('', 'objective', e.target.value)}
                                        rows={4}
                                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors resize-none ${
                                            errors.objective ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                        }`}
                                        placeholder="Write a brief objective about your career goals and aspirations..."
                                    />
                                    {errors.objective && (
                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                            <AlertCircle className="w-4 h-4" />
                                            {errors.objective}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Education */}
                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <GraduationCap className="w-6 h-6 text-red-600" />
                                    <h3 className="text-2xl font-bold text-gray-900">Education</h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => addArrayItem('education', {
                                        id: Date.now(),
                                        level: '',
                                        institution: '',
                                        degree: '',
                                        startYear: '',
                                        endYear: '',
                                        grade: '',
                                        stream: ''
                                    })}
                                    className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                    Add Education
                                </button>
                            </div>

                            {formData.education.map((edu, index) => (
                                <div key={edu.id} className="border border-gray-200 rounded-lg p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-lg font-semibold text-gray-900">Education #{index + 1}</h4>
                                        {formData.education.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeArrayItem('education', edu.id)}
                                                className="text-red-600 hover:text-red-700 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Education Level *</label>
                                            <select
                                                value={edu.level}
                                                onChange={(e) => handleInputChange('education', 'level', e.target.value, index)}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                                    errors[`education_${index}_level`] ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                                }`}
                                            >
                                                <option value="">Select level</option>
                                                <option value="Engineering">Engineering</option>
                                                <option value="12th/PU">12th/PU</option>
                                                <option value="10th/SLC">10th/SLC</option>
                                                <option value="Master's">Master's</option>
                                                <option value="PhD">PhD</option>
                                            </select>
                                            {errors[`education_${index}_level`] && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors[`education_${index}_level`]}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Institution *</label>
                                            <input
                                                type="text"
                                                value={edu.institution}
                                                onChange={(e) => handleInputChange('education', 'institution', e.target.value, index)}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                                    errors[`education_${index}_institution`] ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                                }`}
                                                placeholder="e.g., JSS Academy of Technical Education"
                                            />
                                            {errors[`education_${index}_institution`] && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors[`education_${index}_institution`]}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Degree/Stream *</label>
                                            <input
                                                type="text"
                                                value={edu.degree}
                                                onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                                    errors[`education_${index}_degree`] ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                                }`}
                                                placeholder="e.g., Computer Science Engineering"
                                            />
                                            {errors[`education_${index}_degree`] && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors[`education_${index}_degree`]}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Grade/Percentage</label>
                                            <input
                                                type="text"
                                                value={edu.grade}
                                                onChange={(e) => handleInputChange('education', 'grade', e.target.value, index)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                placeholder="e.g., CGPA: 8.5 or 92.8%"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Start Year</label>
                                            <input
                                                type="text"
                                                value={edu.startYear}
                                                onChange={(e) => handleInputChange('education', 'startYear', e.target.value, index)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                placeholder="e.g., 2022"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">End Year</label>
                                            <input
                                                type="text"
                                                value={edu.endYear}
                                                onChange={(e) => handleInputChange('education', 'endYear', e.target.value, index)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                placeholder="e.g., 2026"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Step 3: Experience */}
                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <Briefcase className="w-6 h-6 text-red-600" />
                                    <h3 className="text-2xl font-bold text-gray-900">Experience</h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => addArrayItem('experience', {
                                        id: Date.now(),
                                        company: '',
                                        role: '',
                                        startDate: '',
                                        endDate: '',
                                        description: ''
                                    })}
                                    className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                    Add Experience
                                </button>
                            </div>

                            {formData.experience.map((exp, index) => (
                                <div key={exp.id} className="border border-gray-200 rounded-lg p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-lg font-semibold text-gray-900">Experience #{index + 1}</h4>
                                        {formData.experience.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeArrayItem('experience', exp.id)}
                                                className="text-red-600 hover:text-red-700 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Company Name *</label>
                                            <input
                                                type="text"
                                                value={exp.company}
                                                onChange={(e) => handleInputChange('experience', 'company', e.target.value, index)}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                                    errors[`experience_${index}_company`] ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                                }`}
                                                placeholder="e.g., TechCorp Solutions"
                                            />
                                            {errors[`experience_${index}_company`] && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors[`experience_${index}_company`]}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Role/Position *</label>
                                            <input
                                                type="text"
                                                value={exp.role}
                                                onChange={(e) => handleInputChange('experience', 'role', e.target.value, index)}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                                    errors[`experience_${index}_role`] ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                                }`}
                                                placeholder="e.g., Software Development Intern"
                                            />
                                            {errors[`experience_${index}_role`] && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors[`experience_${index}_role`]}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                                            <input
                                                type="text"
                                                value={exp.startDate}
                                                onChange={(e) => handleInputChange('experience', 'startDate', e.target.value, index)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                placeholder="e.g., Jun 2024"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                                            <input
                                                type="text"
                                                value={exp.endDate}
                                                onChange={(e) => handleInputChange('experience', 'endDate', e.target.value, index)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                placeholder="e.g., Aug 2024 or Present"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                            <textarea
                                                value={exp.description}
                                                onChange={(e) => handleInputChange('experience', 'description', e.target.value, index)}
                                                rows={3}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors resize-none bg-white hover:border-gray-400"
                                                placeholder="Describe your role, responsibilities, and achievements..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Step 4: Projects */}
                    {currentStep === 4 && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <Code className="w-6 h-6 text-red-600" />
                                    <h3 className="text-2xl font-bold text-gray-900">Projects</h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => addArrayItem('projects', {
                                        id: Date.now(),
                                        title: '',
                                        description: '',
                                        techStack: [],
                                        githubLink: '',
                                        demoLink: ''
                                    })}
                                    className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                    Add Project
                                </button>
                            </div>

                            {formData.projects.map((project, index) => (
                                <div key={project.id} className="border border-gray-200 rounded-lg p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-lg font-semibold text-gray-900">Project #{index + 1}</h4>
                                        {formData.projects.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeArrayItem('projects', project.id)}
                                                className="text-red-600 hover:text-red-700 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Project Title *</label>
                                            <input
                                                type="text"
                                                value={project.title}
                                                onChange={(e) => handleInputChange('projects', 'title', e.target.value, index)}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                                    errors[`project_${index}_title`] ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                                }`}
                                                placeholder="e.g., E-Commerce Platform"
                                            />
                                            {errors[`project_${index}_title`] && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors[`project_${index}_title`]}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                                            <textarea
                                                value={project.description}
                                                onChange={(e) => handleInputChange('projects', 'description', e.target.value, index)}
                                                rows={3}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors resize-none ${
                                                    errors[`project_${index}_description`] ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                                }`}
                                                placeholder="Describe your project, its features, and technologies used..."
                                            />
                                            {errors[`project_${index}_description`] && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors[`project_${index}_description`]}
                                                </p>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Link</label>
                                                <input
                                                    type="url"
                                                    value={project.githubLink}
                                                    onChange={(e) => handleInputChange('projects', 'githubLink', e.target.value, index)}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                    placeholder="https://github.com/username/project"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Demo Link</label>
                                                <input
                                                    type="url"
                                                    value={project.demoLink}
                                                    onChange={(e) => handleInputChange('projects', 'demoLink', e.target.value, index)}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                    placeholder="https://project-demo.vercel.app"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Tech Stack (comma-separated)</label>
                                            <input
                                                type="text"
                                                value={project.techStack.join(', ')}
                                                onChange={(e) => {
                                                    const techArray = e.target.value.split(',').map(tech => tech.trim()).filter(tech => tech)
                                                    handleInputChange('projects', 'techStack', techArray, index)
                                                }}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                placeholder="React, Node.js, MongoDB, Express"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Step 5: Certifications */}
                    {currentStep === 5 && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <Certificate className="w-6 h-6 text-red-600" />
                                    <h3 className="text-2xl font-bold text-gray-900">Certifications</h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => addArrayItem('certifications', {
                                        id: Date.now(),
                                        name: '',
                                        issuer: '',
                                        date: '',
                                        credentialId: '',
                                        viewLink: ''
                                    })}
                                    className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                    Add Certification
                                </button>
                            </div>

                            {formData.certifications.map((cert, index) => (
                                <div key={cert.id} className="border border-gray-200 rounded-lg p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-lg font-semibold text-gray-900">Certification #{index + 1}</h4>
                                        {formData.certifications.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeArrayItem('certifications', cert.id)}
                                                className="text-red-600 hover:text-red-700 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Certification Name *</label>
                                            <input
                                                type="text"
                                                value={cert.name}
                                                onChange={(e) => handleInputChange('certifications', 'name', e.target.value, index)}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                                    errors[`cert_${index}_name`] ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                                }`}
                                                placeholder="e.g., AWS Certified Cloud Practitioner"
                                            />
                                            {errors[`cert_${index}_name`] && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors[`cert_${index}_name`]}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Issuer *</label>
                                            <input
                                                type="text"
                                                value={cert.issuer}
                                                onChange={(e) => handleInputChange('certifications', 'issuer', e.target.value, index)}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                                                    errors[`cert_${index}_issuer`] ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white hover:border-gray-400'
                                                }`}
                                                placeholder="e.g., Amazon Web Services"
                                            />
                                            {errors[`cert_${index}_issuer`] && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors[`cert_${index}_issuer`]}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                                            <input
                                                type="text"
                                                value={cert.date}
                                                onChange={(e) => handleInputChange('certifications', 'date', e.target.value, index)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                placeholder="e.g., Sep 2024"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Credential ID</label>
                                            <input
                                                type="text"
                                                value={cert.credentialId}
                                                onChange={(e) => handleInputChange('certifications', 'credentialId', e.target.value, index)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                placeholder="e.g., AWS-CCP-123456"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">View Link</label>
                                            <input
                                                type="url"
                                                value={cert.viewLink}
                                                onChange={(e) => handleInputChange('certifications', 'viewLink', e.target.value, index)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                                placeholder="https://aws.amazon.com/verification"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Step 6: Skills & More */}
                    {currentStep === 6 && (
                        <div className="space-y-8">
                            {/* Skills */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <Star className="w-6 h-6 text-red-600" />
                                    <h3 className="text-2xl font-bold text-gray-900">Skills</h3>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newSkill}
                                            onChange={(e) => setNewSkill(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                            placeholder="Add a skill (e.g., JavaScript, React, Python)"
                                        />
                                        <button
                                            type="button"
                                            onClick={addSkill}
                                            className="bg-red-100 text-red-700 px-4 py-3 rounded-lg hover:bg-red-200 transition-colors"
                                        >
                                            <Plus className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {formData.skills.map((skill, index) => (
                                            <span key={index} className="bg-gradient-to-r from-red-100 to-red-200 text-red-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                                                {skill}
                                                <button
                                                    type="button"
                                                    onClick={() => removeSkill(skill)}
                                                    className="text-red-600 hover:text-red-800"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Hobbies */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <Heart className="w-6 h-6 text-red-600" />
                                    <h3 className="text-2xl font-bold text-gray-900">Hobbies & Interests</h3>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newHobby}
                                            onChange={(e) => setNewHobby(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && addHobby()}
                                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                            placeholder="Add a hobby (e.g., Photography, Gaming, Chess)"
                                        />
                                        <button
                                            type="button"
                                            onClick={addHobby}
                                            className="bg-red-100 text-red-700 px-4 py-3 rounded-lg hover:bg-red-200 transition-colors"
                                        >
                                            <Plus className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {formData.hobbies.map((hobby, index) => (
                                            <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                                                {hobby}
                                                <button
                                                    type="button"
                                                    onClick={() => removeHobby(hobby)}
                                                    className="text-gray-600 hover:text-gray-800"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Interested Jobs */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <Briefcase className="w-6 h-6 text-red-600" />
                                    <h3 className="text-2xl font-bold text-gray-900">Interested Jobs</h3>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newJob}
                                            onChange={(e) => setNewJob(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && addJob()}
                                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-white hover:border-gray-400"
                                            placeholder="Add a job role (e.g., Software Engineer, Full Stack Developer)"
                                        />
                                        <button
                                            type="button"
                                            onClick={addJob}
                                            className="bg-red-100 text-red-700 px-4 py-3 rounded-lg hover:bg-red-200 transition-colors"
                                        >
                                            <Plus className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {formData.interestedJobs.map((job, index) => (
                                            <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                                                {job}
                                                <button
                                                    type="button"
                                                    onClick={() => removeJob(job)}
                                                    className="text-gray-600 hover:text-gray-800"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={prevStep}
                            disabled={currentStep === 1}
                            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                                currentStep === 1
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                        >
                            Previous
                        </button>

                        {currentStep < 6 ? (
                            <button
                                type="button"
                                onClick={nextStep}
                                className="bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200"
                            >
                                Next Step
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-5 h-5" />
                                        Complete Setup
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfileSetup
