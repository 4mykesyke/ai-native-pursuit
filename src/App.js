import React, { useState, useEffect, createContext, useContext, useCallback, useMemo } from 'react';

// AppContext provides global state to all components
const AppContext = createContext();

const App = () => {
  // State variables for application logic
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Tracks user authentication status
  const [currentUser, setCurrentUser] = useState(null); // Stores current user's basic info
  const [myProfiles, setMyProfiles] = useState([]); // Array of digital contact profiles created by the user
  const [receivedContacts, setReceivedContacts] = useState([]); // Array of contacts received from others
  const [activeScreen, setActiveScreen] = useState('auth'); // Controls which screen is currently displayed
  const [selectedProfileId, setSelectedProfileId] = useState(null); // Used to pass profile ID for editing/sharing
  const [notifications, setNotifications] = useState([]); // Stores in-app notifications
  const [isLoading, setIsLoading] = useState(false); // Loading state for better UX
  const [error, setError] = useState(null); // Error state for better error handling

  // Enhanced error handling
  const handleError = useCallback((errorMessage) => {
    setError(errorMessage);
    // Auto-clear error after 5 seconds
    setTimeout(() => setError(null), 5000);
  }, []);

  // Enhanced login with error handling
  const handleLogin = useCallback((username, password) => {
    try {
      setIsLoading(true);
      setError(null);
      
      if (!username || username.trim().length < 2) {
        throw new Error('Username must be at least 2 characters long');
      }

      // Check for invalid credentials (for testing purposes)
      if (username === 'invalid' || password === 'invalid') {
        throw new Error('Invalid username or password');
      }

      setIsLoggedIn(true);
      setCurrentUser({ id: username, name: username });
      
      // Load dummy data for demonstration purposes upon login
      setMyProfiles([
        { 
          id: 'prof1', 
          type: 'Professional', 
          name: 'Alice Smith', 
          title: 'Software Engineer', 
          company: 'Tech Solutions Inc.', 
          phone: '555-123-4567', 
          email: 'alice.s@tech.com', 
          linkedin: 'linkedin.com/in/alicesmith',
          videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4', // Sample video URL
          createdAt: Date.now() - 86400000 // 1 day ago
        },
        { 
          id: 'pers1', 
          type: 'Personal', 
          name: 'Alice Smith', 
          phone: '555-987-6543', 
          email: 'alice.p@email.com',
          createdAt: Date.now() - 172800000 // 2 days ago
        }
      ]);
      
      setReceivedContacts([
        { 
          id: 'contact1', 
          name: 'Bob Johnson', 
          title: 'Product Manager', 
          company: 'Innovate Co.', 
          phone: '555-111-2222', 
          email: 'bob.j@innovate.com', 
          videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4', // Sample video URL
          lastUpdated: Date.now() - 3600000,
          receivedAt: Date.now() - 86400000
        },
        { 
          id: 'contact2', 
          name: 'Charlie Brown', 
          title: 'UX Designer', 
          company: 'Creative Hub', 
          phone: '555-333-4444', 
          email: 'charlie.b@creative.com', 
          lastUpdated: Date.now() - 7200000,
          receivedAt: Date.now() - 172800000
        }
      ]);
      
      setActiveScreen('dashboard');
      
      // Add welcome notification
      setNotifications(prev => [...prev, { 
        id: Date.now(), 
        message: `Welcome back, ${username}!`, 
        type: 'success',
        timestamp: Date.now()
      }]);
      
    } catch (err) {
      handleError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [handleError]);

  // Enhanced logout with cleanup
  const handleLogout = useCallback(() => {
    setIsLoading(true);
    
    // Clear all state
    setIsLoggedIn(false);
    setCurrentUser(null);
    setMyProfiles([]);
    setReceivedContacts([]);
    setNotifications([]);
    setActiveScreen('auth');
    setError(null);
    
    setIsLoading(false);
  }, []);

  // Enhanced profile saving with validation
  const saveProfile = useCallback((profile) => {
    try {
      setError(null);
      
      // Basic validation
      if (!profile.name || !profile.name.trim()) {
        throw new Error('Profile name is required');
      }
      
      if (!profile.email || !profile.email.includes('@')) {
        throw new Error('Valid email is required');
      }

      if (profile.id) {
        // Update existing profile
        setMyProfiles(prev => prev.map(p => p.id === profile.id ? { ...profile, updatedAt: Date.now() } : p));
        
        setNotifications(prev => [...prev, { 
          id: Date.now(), 
          message: `Profile "${profile.name}" updated successfully!`, 
          type: 'success',
          timestamp: Date.now()
        }]);
      } else {
        // Create new profile
        const newProfile = { 
          ...profile, 
          id: `prof${Date.now()}`, 
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        setMyProfiles(prev => [...prev, newProfile]);
        
        setNotifications(prev => [...prev, { 
          id: Date.now(), 
          message: `Profile "${profile.name}" created successfully!`, 
          type: 'success',
          timestamp: Date.now()
        }]);
      }
      
      setActiveScreen('dashboard');
      
    } catch (err) {
      handleError(err.message);
    }
  }, [handleError]);

  // Enhanced contact receiving with validation
  const receiveContact = useCallback((contactData) => {
    try {
      setError(null);
      
      if (!contactData.name || !contactData.name.trim()) {
        throw new Error('Contact name is required');
      }

      const newContact = { 
        ...contactData, 
        id: `rec${Date.now()}`, 
        lastUpdated: Date.now(),
        receivedAt: Date.now()
      };
      
      setReceivedContacts(prev => [...prev, newContact]);
      
      setNotifications(prev => [...prev, { 
        id: Date.now(), 
        message: `New contact received: ${newContact.name}`, 
        type: 'info',
        timestamp: Date.now()
      }]);
      
      setActiveScreen('dashboard');
      
    } catch (err) {
      handleError(err.message);
    }
  }, [handleError]);

  // Enhanced contact update simulation
  const simulateContactUpdate = useCallback((contactId) => {
    setReceivedContacts(prevContacts => {
      return prevContacts.map(contact => {
        if (contact.id === contactId) {
          const updatedContact = { 
            ...contact, 
            title: `Updated ${contact.title} (Simulated)`, 
            lastUpdated: Date.now() 
          };
          
          setNotifications(prev => [...prev, { 
            id: Date.now(), 
            message: `${updatedContact.name}'s profile has been updated!`, 
            type: 'info',
            timestamp: Date.now()
          }]);
          
          return updatedContact;
        }
        return contact;
      });
    });
  }, []);

  // Enhanced navigation with validation
  const navigateTo = useCallback((screen, profileId = null) => {
    setActiveScreen(screen);
    setSelectedProfileId(profileId);
    setError(null); // Clear any existing errors when navigating
  }, []);

  // Clear notifications
  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  // Remove specific notification
  const removeNotification = useCallback((notificationId) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
  }, []);

  // Memoized context value for performance
  const contextValue = useMemo(() => ({
    currentUser,
    myProfiles,
    receivedContacts,
    notifications,
    isLoading,
    error,
    saveProfile,
    receiveContact,
    simulateContactUpdate,
    navigateTo,
    handleLogout,
    selectedProfileId,
    clearNotifications,
    removeNotification,
    handleError
  }), [
    currentUser,
    myProfiles,
    receivedContacts,
    notifications,
    isLoading,
    error,
    saveProfile,
    receiveContact,
    simulateContactUpdate,
    navigateTo,
    handleLogout,
    selectedProfileId,
    clearNotifications,
    removeNotification,
    handleError
  ]);

  // Auto-clear old notifications (older than 24 hours)
  useEffect(() => {
    const interval = setInterval(() => {
      const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);
      setNotifications(prev => prev.filter(notif => notif.timestamp > oneDayAgo));
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <AppContext.Provider value={contextValue}>
      {/* Tailwind CSS and Inter font import */}
      <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 font-inter">
        <style>
          {`
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          `}
        </style>

        {/* Conditional rendering based on login status */}
        {!isLoggedIn ? (
          <AuthScreen onLogin={handleLogin} error={error} />
        ) : (
          <div className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-6 md:p-8">
            <Header />
            <NotificationCenter /> {/* Displays transient notifications */}
            <hr className="my-6 border-gray-200" />
            {/* Render active screen component */}
            {activeScreen === 'dashboard' && <Dashboard />}
            {activeScreen === 'create-profile' && <ProfileEditor />}
            {activeScreen === 'edit-profile' && <ProfileEditor profile={myProfiles.find(p => p.id === selectedProfileId)} />}
            {activeScreen === 'share-profile' && <ShareProfile profile={myProfiles.find(p => p.id === selectedProfileId)} />}
            {activeScreen === 'receive-contact' && <ReceiveContact />}
            {activeScreen === 'features' && <FeaturesOverview />}
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
};

// --- Component Definitions ---

// AuthScreen component for user login/registration simulation
const AuthScreen = ({ onLogin, error }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false); // Toggle between login and register

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation for demo
    if (username && password) {
      onLogin(username, password); // Call the login handler from App component
    } else {
      // In a real app, use a custom modal instead of alert()
      alert('Please enter username and password.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full">
      <div className="bg-white shadow-lg rounded-xl p-8 md:p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {isRegister ? 'Register' : 'Login'} to My Share Contact App
        </h2>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              type="text"
              id="username"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
          >
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          {isRegister ? 'Already have an account?' : 'Don\'t have an account?'}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-blue-600 hover:underline ml-1 font-medium"
          >
            {isRegister ? 'Login here' : 'Register now'}
          </button>
        </p>
      </div>
    </div>
  );
};

// Header component displayed after login
const Header = () => {
  const { currentUser, handleLogout, navigateTo } = useContext(AppContext);
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold text-gray-900">My Share Contact App</h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-700">Welcome, {currentUser?.name}!</span>
        <button
          onClick={() => navigateTo('features')}
          className="px-4 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition duration-300 shadow-sm"
        >
          Features
        </button>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition duration-300 shadow-sm"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

// Dashboard component displaying user's profiles and received contacts
const Dashboard = () => {
  const { myProfiles, receivedContacts, navigateTo, simulateContactUpdate } = useContext(AppContext);

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">My Profiles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {myProfiles.map(profile => (
          <div key={profile.id} className="bg-blue-50 p-4 rounded-lg shadow-sm border border-blue-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-blue-800">{profile.name} ({profile.type})</h3>
                <p className="text-gray-700 text-sm">{profile.title} at {profile.company}</p>
                {profile.videoUrl && (
                  <div className="flex items-center mt-1">
                    <span className="text-green-600 text-xs font-medium">🎥 Video Introduction</span>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-3 flex space-x-2">
              <button
                onClick={() => navigateTo('edit-profile', profile.id)}
                className="px-3 py-1 bg-yellow-500 text-white text-sm rounded-md hover:bg-yellow-600 transition duration-300"
              >
                Edit
              </button>
              <button
                onClick={() => navigateTo('share-profile', profile.id)}
                className="px-3 py-1 bg-green-500 text-white text-sm rounded-md hover:bg-green-600 transition duration-300"
              >
                Share
              </button>
            </div>
          </div>
        ))}
        {/* Button to add a new profile */}
        <button
          onClick={() => navigateTo('create-profile')}
          className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition duration-300"
        >
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          Add New Profile
        </button>
      </div>

      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Received Contacts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {receivedContacts.map(contact => (
          <div key={contact.id} className="bg-purple-50 p-4 rounded-lg shadow-sm border border-purple-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-purple-800">{contact.name}</h3>
                <p className="text-gray-700 text-sm">{contact.title} at {contact.company}</p>
                <p className="text-gray-500 text-xs mt-1">Last Updated: {new Date(contact.lastUpdated).toLocaleDateString()}</p>
                {contact.videoUrl && (
                  <div className="flex items-center mt-1">
                    <span className="text-green-600 text-xs font-medium">🎥 Video Introduction</span>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-3">
              {/* Button to simulate an update for a received contact */}
              <button
                onClick={() => simulateContactUpdate(contact.id)}
                className="px-3 py-1 bg-indigo-500 text-white text-sm rounded-md hover:bg-indigo-600 transition duration-300"
              >
                Simulate Update
              </button>
            </div>
          </div>
        ))}
        {/* Button to receive a new contact */}
        <button
          onClick={() => navigateTo('receive-contact')}
          className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-400 hover:text-purple-600 transition duration-300"
        >
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
          Receive New Contact
        </button>
      </div>
    </div>
  );
};

// VideoRecorder component for recording and uploading videos
const VideoRecorder = ({ onVideoRecorded, onVideoUploaded, existingVideoUrl }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [videoPreview, setVideoPreview] = useState(existingVideoUrl || '');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  // Start recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 }, 
          height: { ideal: 720 } 
        }, 
        audio: true 
      });
      
      const recorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9,opus'
      });
      
      const chunks = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };
      
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setVideoPreview(url);
        setRecordedChunks(chunks);
        onVideoRecorded(blob, url);
      };
      
      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setError('');
    } catch (err) {
      setError('Unable to access camera/microphone. Please check permissions.');
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        setError('Video file size must be less than 50MB');
        return;
      }
      
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
      onVideoUploaded(file, url);
      setError('');
    }
  };

  // Delete video
  const deleteVideo = () => {
    setVideoPreview('');
    setRecordedChunks([]);
    onVideoRecorded(null, '');
    setError('');
  };

  return (
    <div className="space-y-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
      <h3 className="text-lg font-semibold text-gray-800">Video Introduction</h3>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Video Preview */}
      {videoPreview && (
        <div className="relative">
          <video 
            controls 
            className="w-full max-w-md mx-auto rounded-lg shadow-md"
            src={videoPreview}
          />
          <button
            onClick={deleteVideo}
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600"
            title="Delete video"
          >
            ×
          </button>
        </div>
      )}

      {/* Recording Controls */}
      <div className="flex flex-wrap gap-3 justify-center">
        {!isRecording ? (
          <button
            onClick={startRecording}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-300 flex items-center gap-2"
          >
            <span className="w-3 h-3 bg-white rounded-full"></span>
            Record Video
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition duration-300 flex items-center gap-2"
          >
            <span className="w-3 h-3 bg-white rounded-full"></span>
            Stop Recording
          </button>
        )}

        {/* File Upload */}
        <label className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer flex items-center gap-2">
          <input
            type="file"
            accept="video/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          📁 Upload Video
        </label>
      </div>

      <p className="text-sm text-gray-600 text-center">
        Record a short introduction video or upload an existing one (max 50MB)
      </p>
    </div>
  );
};

// ProfileEditor component for creating and editing contact profiles
const ProfileEditor = ({ profile }) => {
  const { saveProfile, navigateTo } = useContext(AppContext);
  // Initialize form data with existing profile data or default empty values
  const [formData, setFormData] = useState(profile || {
    type: 'Professional',
    name: '',
    title: '',
    company: '',
    phone: '',
    email: '',
    linkedin: '',
    profilePicture: 'https://placehold.co/100x100/aabbcc/ffffff?text=P', // Placeholder image
    videoUrl: '', // New field for video URL
    videoBlob: null // New field for video blob data
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle video recording
  const handleVideoRecorded = (blob, url) => {
    setFormData({ 
      ...formData, 
      videoBlob: blob,
      videoUrl: url 
    });
  };

  // Handle video upload
  const handleVideoUploaded = (file, url) => {
    setFormData({ 
      ...formData, 
      videoBlob: file,
      videoUrl: url 
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    saveProfile(formData); // Call saveProfile from context
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">{profile ? 'Edit Profile' : 'Create New Profile'}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Profile Type selection */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Profile Type</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          >
            <option>Professional</option>
            <option>Personal</option>
            <option>Event-Specific</option>
          </select>
        </div>
        {/* Input fields for profile details */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" required />
        </div>
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Company</label>
          <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
        </div>
        <div>
          <label htmlFor="linkedin" className="block text-sm font-medium text-gray-700 mb-1">LinkedIn URL</label>
          <input type="url" id="linkedin" name="linkedin" value={formData.linkedin} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
        </div>

        {/* Video Recorder Component */}
        <VideoRecorder
          onVideoRecorded={handleVideoRecorded}
          onVideoUploaded={handleVideoUploaded}
          existingVideoUrl={formData.videoUrl}
        />

        {/* Action buttons */}
        <div className="flex space-x-4">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
          >
            Save Profile
          </button>
          <button
            type="button"
            onClick={() => navigateTo('dashboard')}
            className="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 transition duration-300 shadow-md"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

// ShareProfile component for displaying QR code and shareable link
const ShareProfile = ({ profile }) => {
  const { navigateTo } = useContext(AppContext);
  const [qrSvg, setQrSvg] = useState('');
  // Simulated share link (in a real app, this would be a dynamic link to a public profile page)
  const shareLink = profile ? `https://mysharecontact.app/share?id=${profile.id}` : '';

  useEffect(() => {
    if (profile) {
      // --- START: Simple SVG QR code generation simulation ---
      // IMPORTANT: This is a highly simplified, non-functional QR code simulation
      // For a real application, you would use a robust QR code generation library
      // (e.g., 'qrcode.react' or a backend service that generates QR codes).
      // This is purely for visual demonstration within the demo environment.
      const qrData = JSON.stringify(profile); // Data to encode in QR (can be a URL)
      const size = 200; // Size of the QR code SVG
      const dotSize = 4; // Size of each 'dot' in the simulated QR code

      const generateFakeQrSvg = (data, size) => {
        const numDots = size / dotSize;
        let svgPath = '';
        // Create a simple checkerboard-like pattern for demonstration
        for (let i = 0; i < numDots; i++) {
          for (let j = 0; j < numDots; j++) {
            if ((i + j) % 2 === 0) { // Simple pattern for visual effect
              svgPath += `M${j * dotSize},${i * dotSize}h${dotSize}v${dotSize}h-${dotSize}z`;
            }
          }
        }
        return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
                  <rect width="100%" height="100%" fill="#fff"/>
                  <path d="${svgPath}" fill="#000"/>
                </svg>`;
      };
      setQrSvg(generateFakeQrSvg(qrData, size));
      // --- END: Simple SVG QR code generation simulation ---
    }
  }, [profile]);

  // Handle case where no profile is selected
  if (!profile) {
    return (
      <div className="text-center text-red-500">
        Please select a profile to share from the dashboard.
        <button
          onClick={() => navigateTo('dashboard')}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Share {profile.name}'s ({profile.type}) Profile</h2>
      <div className="flex flex-col items-center justify-center space-y-6">
        {/* QR Code display section */}
        <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
          <h3 className="text-xl font-medium text-gray-700 mb-2">Scan QR Code</h3>
          <div className="w-48 h-48 mx-auto" data-testid="qr-code" dangerouslySetInnerHTML={{ __html: qrSvg }} />
          <p className="text-sm text-gray-500 mt-2">Recipient scans with their phone camera.</p>
        </div>

        {/* Video Introduction section */}
        {profile.videoUrl && (
          <div className="w-full max-w-md bg-white p-4 rounded-lg shadow-md border border-gray-200">
            <h3 className="text-xl font-medium text-gray-700 mb-2">Video Introduction</h3>
            <video 
              controls 
              className="w-full rounded-lg shadow-sm"
              src={profile.videoUrl}
            />
            <p className="text-sm text-gray-500 mt-2">Personal introduction video</p>
          </div>
        )}

        {/* Share Link section */}
        <div className="w-full max-w-md bg-white p-4 rounded-lg shadow-md border border-gray-200">
          <h3 className="text-xl font-medium text-gray-700 mb-2">Share Link</h3>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              readOnly
              value={shareLink}
              className="flex-grow px-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50"
            />
            <button
              onClick={async () => {
                try {
                  // Use modern clipboard API if available
                  if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(shareLink);
                  } else {
                    // Fallback for older browsers
                    const tempInput = document.createElement('input');
                    tempInput.value = shareLink;
                    document.body.appendChild(tempInput);
                    tempInput.select();
                    document.execCommand('copy');
                    document.body.removeChild(tempInput);
                  }
                  // In a real app, use a custom modal instead of alert
                  console.log('Link copied to clipboard!');
                } catch (error) {
                  console.error('Failed to copy link:', error);
                }
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 shadow-sm"
            >
              Copy
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-2">Send this link via email, SMS, or messaging apps.</p>
        </div>

        <button
          onClick={() => navigateTo('dashboard')}
          className="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 transition duration-300 shadow-md"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

// ReceiveContact component to simulate receiving a new contact
const ReceiveContact = () => {
  const { receiveContact, navigateTo } = useContext(AppContext);
  // State for simulating incoming contact data
  const [simulatedContactData, setSimulatedContactData] = useState({
    name: '',
    title: '',
    company: '',
    phone: '',
    email: ''
  });

  // Handle the simulated reception of a contact
  const handleSimulateReceive = () => {
    if (simulatedContactData.name && simulatedContactData.email) {
      receiveContact(simulatedContactData); // Add the simulated contact to received contacts
      alert('Contact simulated and received!'); // In a real app, use a custom modal
      // Clear the form after simulation
      setSimulatedContactData({ name: '', title: '', company: '', phone: '', email: '' });
    } else {
      alert('Please enter at least Name and Email for the simulated contact.');
    }
  };

  // Handle input changes for the simulated contact form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSimulatedContactData({ ...simulatedContactData, [name]: value });
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Receive New Contact</h2>
      <p className="text-gray-600 mb-6">
        (Simulate receiving a contact from another user, e.g., by scanning their QR code or clicking their link.)
      </p>

      {/* Form for simulating contact data input */}
      <div className="w-full max-w-md mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-200 space-y-4">
        <h3 className="text-xl font-medium text-gray-700 mb-2">Simulate Contact Data</h3>
        <div>
          <label htmlFor="simName" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input type="text" id="simName" name="name" value={simulatedContactData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="e.g., Jane Doe" required />
        </div>
        <div>
          <label htmlFor="simTitle" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input type="text" id="simTitle" name="title" value={simulatedContactData.title} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="e.g., Marketing Lead" />
        </div>
        <div>
          <label htmlFor="simCompany" className="block text-sm font-medium text-gray-700 mb-1">Company</label>
          <input type="text" id="simCompany" name="company" value={simulatedContactData.company} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="e.g., Acme Corp." />
        </div>
        <div>
          <label htmlFor="simPhone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input type="tel" id="simPhone" name="phone" value={simulatedContactData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="e.g., 555-000-1111" />
        </div>
        <div>
          <label htmlFor="simEmail" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" id="simEmail" name="email" value={simulatedContactData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="e.g., jane.d@acmecorp.com" required />
        </div>
        <button
          onClick={handleSimulateReceive}
          className="w-full px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition duration-300 shadow-md"
        >
          Simulate Receive Contact
        </button>
      </div>

      <button
        onClick={() => navigateTo('dashboard')}
        className="mt-6 px-6 py-2 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 transition duration-300 shadow-md"
      >
        Back to Dashboard
      </button>
    </div>
  );
};

// NotificationCenter component to display transient notifications
const NotificationCenter = () => {
  const { notifications, removeNotification } = useContext(AppContext);

  // Remove notification after a delay
  useEffect(() => {
    if (notifications.length > 0) {
      const timer = setTimeout(() => {
        removeNotification(notifications[0].id); // Remove the oldest notification
      }, 3000); // Notifications disappear after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [notifications, removeNotification]);

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map(notification => (
        <div
          key={notification.id}
          className="bg-blue-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center justify-between animate-fade-in-down"
          role="alert"
        >
          <span>{notification.message}</span>
          <button onClick={() => removeNotification(notification.id)} className="ml-4 text-white hover:text-blue-200">
            {/* Close icon */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      ))}
      {/* CSS for notification animation */}
      <style>{`
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

// FeaturesOverview component to display planned future features
const FeaturesOverview = () => {
  const { navigateTo } = useContext(AppContext);
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">App Features Overview</h2>
      <p className="text-gray-600 mb-6">
        "My Share Contact App" is designed with growth and scalability in mind, offering a robust set of features across its development phases.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* MVP Features */}
        <div className="bg-green-50 p-5 rounded-lg shadow-sm border border-green-200">
          <h3 className="text-xl font-bold text-green-800 mb-3">Phase 1: Core Exchange (MVP)</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>**User Profile Creation:** Basic contact details.</li>
            <li>**Single Profile Type:** Professional profile.</li>
            <li>**QR Code Sharing:** Instant, contactless exchange.</li>
            <li>**Contact Saving (Recipient):** Easy saving for recipients (web-based).</li>
            <li>**Basic User Authentication:** Secure login/registration.</li>
          </ul>
        </div>

        {/* Phase 2 Features */}
        <div className="bg-blue-50 p-5 rounded-lg shadow-sm border border-blue-200">
          <h3 className="text-xl font-bold text-blue-800 mb-3">Phase 2: Smart Networker</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>**Multiple Profile Types:** Personal, Event-Specific, etc.</li>
            <li>**Remote Sharing (Link/Email/SMS):** Share contacts anywhere.</li>
            <li>**Automatic Contact Updates:** Contacts stay current when profiles change.</li>
            <li>**In-App Contact Receiving:** Scan/import contacts directly.</li>
            <li>**Basic Contact Management:** View and organize saved contacts.</li>
          </ul>
        </div>

        {/* Phase 3 Features (Future Expansion) */}
        <div className="bg-purple-50 p-5 rounded-lg shadow-sm border border-purple-200">
          <h3 className="text-xl font-bold text-purple-800 mb-3">Phase 3: Connected Ecosystem (Future)</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>**CRM Integration:** Sync contacts with Salesforce, HubSpot, etc. (Placeholder)</li>
            <li>**Team & Organizational Accounts:** Centralized management for teams. (Placeholder)</li>
            <li>**Advanced Analytics:** Insights into sharing patterns and engagement. (Placeholder)</li>
            <li>**AI-Powered Suggestions:** Smart recommendations for sharing. (Placeholder)</li>
            <li>**Native App Enhancements:** Deeper device integration, NFC. (Placeholder)</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => navigateTo('dashboard')}
          className="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 transition duration-300 shadow-md"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default App; 