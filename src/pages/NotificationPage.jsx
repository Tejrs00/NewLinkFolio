import React, { useState, useEffect } from 'react'
import { 
    Bell, 
    Check, 
    X, 
    Users, 
    MessageCircle, 
    Briefcase, 
    Calendar,
    Star,
    ExternalLink,
    Settings,
    Filter
} from 'lucide-react'

const NotificationPage = () => {
    const [notifications, setNotifications] = useState([])
    const [filter, setFilter] = useState('all')
    const [isLoading, setIsLoading] = useState(true)

    // Mock notifications data
    const mockNotifications = [
        {
            id: 1,
            type: 'connection',
            title: 'New Connection Request',
            message: 'Priya Sharma wants to connect with you',
            timestamp: '2 minutes ago',
            isRead: false,
            avatar: null,
            action: 'accept',
            metadata: {
                sender: 'Priya Sharma',
                senderId: 1
            }
        },
        {
            id: 2,
            type: 'message',
            title: 'New Message',
            message: 'Rajesh Kumar sent you a message',
            timestamp: '15 minutes ago',
            isRead: false,
            avatar: null,
            action: 'reply',
            metadata: {
                sender: 'Rajesh Kumar',
                senderId: 2,
                messagePreview: 'Thanks for the referral!'
            }
        },
        {
            id: 3,
            type: 'job',
            title: 'Job Recommendation',
            message: 'New job posting matches your profile: Software Engineer at Google',
            timestamp: '1 hour ago',
            isRead: true,
            avatar: null,
            action: 'view',
            metadata: {
                company: 'Google',
                position: 'Software Engineer',
                jobId: 123
            }
        },
        {
            id: 4,
            type: 'event',
            title: 'Alumni Event',
            message: 'JSSATE Alumni Meet 2024 is happening this weekend',
            timestamp: '3 hours ago',
            isRead: true,
            avatar: null,
            action: 'register',
            metadata: {
                eventName: 'JSSATE Alumni Meet 2024',
                eventDate: '2024-01-15',
                location: 'Bangalore'
            }
        },
        {
            id: 5,
            type: 'achievement',
            title: 'Profile Achievement',
            message: 'Congratulations! Your profile has been viewed 100+ times this month',
            timestamp: '1 day ago',
            isRead: true,
            avatar: null,
            action: 'view',
            metadata: {
                achievement: 'Profile Views',
                count: 100
            }
        },
        {
            id: 6,
            type: 'system',
            title: 'System Update',
            message: 'New features added to LinkFolio: Enhanced messaging and video calls',
            timestamp: '2 days ago',
            isRead: true,
            avatar: null,
            action: 'learn',
            metadata: {
                updateType: 'feature',
                features: ['Enhanced messaging', 'Video calls']
            }
        }
    ]

    useEffect(() => {
        // Simulate loading
        setTimeout(() => {
            setNotifications(mockNotifications)
            setIsLoading(false)
        }, 1000)
    }, [])

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'connection':
                return <Users className="w-5 h-5 text-blue-600" />
            case 'message':
                return <MessageCircle className="w-5 h-5 text-green-600" />
            case 'job':
                return <Briefcase className="w-5 h-5 text-purple-600" />
            case 'event':
                return <Calendar className="w-5 h-5 text-orange-600" />
            case 'achievement':
                return <Star className="w-5 h-5 text-yellow-600" />
            case 'system':
                return <Bell className="w-5 h-5 text-gray-600" />
            default:
                return <Bell className="w-5 h-5 text-gray-600" />
        }
    }

    const getNotificationColor = (type) => {
        switch (type) {
            case 'connection':
                return 'bg-blue-50 border-blue-200'
            case 'message':
                return 'bg-green-50 border-green-200'
            case 'job':
                return 'bg-purple-50 border-purple-200'
            case 'event':
                return 'bg-orange-50 border-orange-200'
            case 'achievement':
                return 'bg-yellow-50 border-yellow-200'
            case 'system':
                return 'bg-gray-50 border-gray-200'
            default:
                return 'bg-gray-50 border-gray-200'
        }
    }

    const filteredNotifications = notifications.filter(notification => {
        if (filter === 'all') return true
        if (filter === 'unread') return !notification.isRead
        return notification.type === filter
    })

    const unreadCount = notifications.filter(n => !n.isRead).length

    const markAsRead = (notificationId) => {
        setNotifications(prev => 
            prev.map(notification => 
                notification.id === notificationId 
                    ? { ...notification, isRead: true }
                    : notification
            )
        )
    }

    const markAllAsRead = () => {
        setNotifications(prev => 
            prev.map(notification => ({ ...notification, isRead: true }))
        )
    }

    const deleteNotification = (notificationId) => {
        setNotifications(prev => prev.filter(n => n.id !== notificationId))
    }

    const handleNotificationAction = (notification) => {
        markAsRead(notification.id)
        
        switch (notification.action) {
            case 'accept':
                console.log('Accepting connection from:', notification.metadata.sender)
                break
            case 'reply':
                console.log('Opening chat with:', notification.metadata.sender)
                break
            case 'view':
                console.log('Viewing job/achievement:', notification.metadata)
                break
            case 'register':
                console.log('Registering for event:', notification.metadata.eventName)
                break
            case 'learn':
                console.log('Learning about new features')
                break
            default:
                console.log('Handling notification:', notification)
        }
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-3 text-gray-600">Loading notifications...</span>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Notifications</h1>
                        <p className="text-gray-600">Stay updated with your network activities</p>
                    </div>
                    <div className="flex items-center gap-4">
                        {unreadCount > 0 && (
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                <span className="text-sm font-medium text-gray-600">{unreadCount} unread</span>
                            </div>
                        )}
                        <button
                            onClick={markAllAsRead}
                            disabled={unreadCount === 0}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Mark all as read
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <Settings className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2">
                    {[
                        { key: 'all', label: 'All' },
                        { key: 'unread', label: 'Unread' },
                        { key: 'connection', label: 'Connections' },
                        { key: 'message', label: 'Messages' },
                        { key: 'job', label: 'Jobs' },
                        { key: 'event', label: 'Events' }
                    ].map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setFilter(tab.key)}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                filter === tab.key
                                    ? 'bg-gradient-to-r from-red-700 to-red-900 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Notifications List */}
            <div className="space-y-4">
                {filteredNotifications.map((notification) => (
                    <div
                        key={notification.id}
                        className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border-l-4 ${getNotificationColor(notification.type)} ${
                            !notification.isRead ? 'border-l-red-500' : ''
                        }`}
                    >
                        <div className="flex items-start gap-4">
                            {/* Icon */}
                            <div className="flex-shrink-0">
                                {getNotificationIcon(notification.type)}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">{notification.title}</h3>
                                        <p className="text-gray-600 text-sm">{notification.message}</p>
                                    </div>
                                    <div className="flex items-center gap-2 ml-4">
                                        <span className="text-xs text-gray-500">{notification.timestamp}</span>
                                        {!notification.isRead && (
                                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                        )}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-2 mt-4">
                                    <button
                                        onClick={() => handleNotificationAction(notification)}
                                        className="px-4 py-2 bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white rounded-lg font-medium transition-all duration-200 text-sm"
                                    >
                                        {notification.action === 'accept' && 'Accept'}
                                        {notification.action === 'reply' && 'Reply'}
                                        {notification.action === 'view' && 'View'}
                                        {notification.action === 'register' && 'Register'}
                                        {notification.action === 'learn' && 'Learn More'}
                                    </button>
                                    <button
                                        onClick={() => markAsRead(notification.id)}
                                        className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                                    >
                                        <Check className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => deleteNotification(notification.id)}
                                        className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Notifications */}
            {filteredNotifications.length === 0 && (
                <div className="text-center py-12">
                    <div className="w-24 h-24 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Bell className="w-12 h-12 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
                    </h3>
                    <p className="text-gray-600">
                        {filter === 'unread' 
                            ? 'You\'re all caught up!' 
                            : 'You\'ll see notifications here when you have new activities'
                        }
                    </p>
                </div>
            )}
        </div>
    )
}

export default NotificationPage
