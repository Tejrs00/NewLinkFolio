import React, { useState, useEffect, useRef } from 'react'
import { 
    Search, 
    Send, 
    Paperclip, 
    Smile, 
    MoreVertical,
    Phone,
    Video,
    Info,
    ArrowLeft,
    Check,
    CheckCheck
} from 'lucide-react'

const MessagingPage = () => {
    const [selectedChat, setSelectedChat] = useState(null)
    const [messageInput, setMessageInput] = useState('')
    const [searchTerm, setSearchTerm] = useState('')
    const messagesEndRef = useRef(null)

    // Mock conversations data
    const conversations = [
        {
            id: 1,
            name: 'Priya Sharma',
            lastMessage: 'Hey! How was the interview?',
            timestamp: '2 min ago',
            unreadCount: 2,
            isOnline: true,
            avatar: null,
            messages: [
                { id: 1, sender: 'Priya Sharma', content: 'Hi! How are you doing?', timestamp: '10:30 AM', isRead: true },
                { id: 2, sender: 'You', content: 'Hey Priya! I\'m doing great, thanks for asking. How about you?', timestamp: '10:32 AM', isRead: true },
                { id: 3, sender: 'Priya Sharma', content: 'I\'m good too! Just finished my project presentation.', timestamp: '10:35 AM', isRead: true },
                { id: 4, sender: 'You', content: 'That\'s awesome! How did it go?', timestamp: '10:36 AM', isRead: true },
                { id: 5, sender: 'Priya Sharma', content: 'It went really well! The panel was impressed with my work.', timestamp: '10:38 AM', isRead: true },
                { id: 6, sender: 'Priya Sharma', content: 'Hey! How was the interview?', timestamp: '2 min ago', isRead: false }
            ]
        },
        {
            id: 2,
            name: 'Rajesh Kumar',
            lastMessage: 'Thanks for the referral!',
            timestamp: '1 hour ago',
            unreadCount: 0,
            isOnline: false,
            avatar: null,
            messages: [
                { id: 1, sender: 'Rajesh Kumar', content: 'Hi! I saw your post about the job opening.', timestamp: '9:15 AM', isRead: true },
                { id: 2, sender: 'You', content: 'Yes! Are you interested in applying?', timestamp: '9:20 AM', isRead: true },
                { id: 3, sender: 'Rajesh Kumar', content: 'Absolutely! Could you help me with a referral?', timestamp: '9:25 AM', isRead: true },
                { id: 4, sender: 'You', content: 'Of course! I\'ll send your details to HR.', timestamp: '9:30 AM', isRead: true },
                { id: 5, sender: 'Rajesh Kumar', content: 'Thanks for the referral!', timestamp: '1 hour ago', isRead: true }
            ]
        },
        {
            id: 3,
            name: 'Anita Singh',
            lastMessage: 'Let\'s catch up this weekend',
            timestamp: '3 hours ago',
            unreadCount: 1,
            isOnline: true,
            avatar: null,
            messages: [
                { id: 1, sender: 'Anita Singh', content: 'Hey! Long time no see!', timestamp: '8:00 AM', isRead: true },
                { id: 2, sender: 'You', content: 'Hi Anita! Yes, it\'s been a while. How have you been?', timestamp: '8:05 AM', isRead: true },
                { id: 3, sender: 'Anita Singh', content: 'I\'ve been great! Working on some exciting projects.', timestamp: '8:10 AM', isRead: true },
                { id: 4, sender: 'You', content: 'That sounds amazing! Tell me more about it.', timestamp: '8:15 AM', isRead: true },
                { id: 5, sender: 'Anita Singh', content: 'Let\'s catch up this weekend', timestamp: '3 hours ago', isRead: false }
            ]
        }
    ]

    const filteredConversations = conversations.filter(conv =>
        conv.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [selectedChat])

    const handleSendMessage = () => {
        if (messageInput.trim() && selectedChat) {
            // In real app, this would send message to backend
            console.log('Sending message:', messageInput)
            setMessageInput('')
        }
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    return (
        <div className="h-[calc(100vh-8rem)] bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden">
            <div className="flex h-full">
                {/* Conversations Sidebar */}
                <div className="w-1/3 border-r border-gray-200 flex flex-col">
                    {/* Header */}
                    <div className="p-4 border-b border-gray-200">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Messages</h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search conversations..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                            />
                        </div>
                    </div>

                    {/* Conversations List */}
                    <div className="flex-1 overflow-y-auto">
                        {filteredConversations.map((conversation) => (
                            <div
                                key={conversation.id}
                                onClick={() => setSelectedChat(conversation)}
                                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                                    selectedChat?.id === conversation.id ? 'bg-red-50 border-r-4 border-r-red-500' : ''
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center relative">
                                        <span className="text-lg font-bold text-red-700">
                                            {conversation.name.split(' ').map(n => n[0]).join('')}
                                        </span>
                                        {conversation.isOnline && (
                                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="font-semibold text-gray-900 truncate">{conversation.name}</h3>
                                            <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                                            {conversation.unreadCount > 0 && (
                                                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                                                    {conversation.unreadCount}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col">
                    {selectedChat ? (
                        <>
                            {/* Chat Header */}
                            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setSelectedChat(null)}
                                        className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
                                    >
                                        <ArrowLeft className="w-5 h-5" />
                                    </button>
                                    <div className="w-10 h-10 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center relative">
                                        <span className="text-sm font-bold text-red-700">
                                            {selectedChat.name.split(' ').map(n => n[0]).join('')}
                                        </span>
                                        {selectedChat.isOnline && (
                                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{selectedChat.name}</h3>
                                        <p className="text-sm text-gray-500">
                                            {selectedChat.isOnline ? 'Online' : 'Last seen recently'}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                                        <Phone className="w-5 h-5 text-gray-600" />
                                    </button>
                                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                                        <Video className="w-5 h-5 text-gray-600" />
                                    </button>
                                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                                        <Info className="w-5 h-5 text-gray-600" />
                                    </button>
                                </div>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                {selectedChat.messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex ${message.sender === 'You' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                            message.sender === 'You'
                                                ? 'bg-gradient-to-r from-red-700 to-red-900 text-white'
                                                : 'bg-gray-100 text-gray-900'
                                        }`}>
                                            <p className="text-sm">{message.content}</p>
                                            <div className={`flex items-center justify-end gap-1 mt-1 ${
                                                message.sender === 'You' ? 'text-red-100' : 'text-gray-500'
                                            }`}>
                                                <span className="text-xs">{message.timestamp}</span>
                                                {message.sender === 'You' && (
                                                    message.isRead ? (
                                                        <CheckCheck className="w-3 h-3" />
                                                    ) : (
                                                        <Check className="w-3 h-3" />
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Message Input */}
                            <div className="p-4 border-t border-gray-200">
                                <div className="flex items-center gap-2">
                                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                                        <Paperclip className="w-5 h-5 text-gray-600" />
                                    </button>
                                    <div className="flex-1 relative">
                                        <input
                                            type="text"
                                            value={messageInput}
                                            onChange={(e) => setMessageInput(e.target.value)}
                                            onKeyPress={handleKeyPress}
                                            placeholder="Type a message..."
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                                        />
                                    </div>
                                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                                        <Smile className="w-5 h-5 text-gray-600" />
                                    </button>
                                    <button
                                        onClick={handleSendMessage}
                                        disabled={!messageInput.trim()}
                                        className="p-2 bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                                    >
                                        <Send className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center">
                            <div className="text-center">
                                <div className="w-24 h-24 bg-gradient-to-r from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <MessageCircle className="w-12 h-12 text-red-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Select a conversation</h3>
                                <p className="text-gray-600">Choose a conversation from the sidebar to start messaging</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default MessagingPage
