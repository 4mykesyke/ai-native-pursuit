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
  const [testVideoUrl, setTestVideoUrl] = useState(''); // For testing video recording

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
  const saveProfile = useCallback(async (profile) => {
    try {
      setError(null);
      
      // Basic validation
      if (!profile.name || !profile.name.trim()) {
        throw new Error('Profile name is required');
      }
      
      if (!profile.email || !profile.email.includes('@')) {
        throw new Error('Valid email is required');
      }

      // Handle video data
      let processedProfile = { ...profile };
      
      if (profile.videoBlob) {
        console.log('Processing video blob:', profile.videoBlob);
        
        // If it's a File object, create a URL
        if (profile.videoBlob instanceof File) {
          processedProfile.videoUrl = URL.createObjectURL(profile.videoBlob);
          console.log('Created video URL from File:', processedProfile.videoUrl);
        }
        // If it's a Blob, create a URL
        else if (profile.videoBlob instanceof Blob) {
          processedProfile.videoUrl = URL.createObjectURL(profile.videoBlob);
          console.log('Created video URL from Blob:', processedProfile.videoUrl);
        }
        // If it's already a URL string, keep it
        else if (typeof profile.videoBlob === 'string') {
          processedProfile.videoUrl = profile.videoBlob;
          console.log('Using existing video URL:', processedProfile.videoUrl);
        }
        
        // Remove the blob from the profile data (can't store in localStorage)
        delete processedProfile.videoBlob;
      }

      console.log('Final profile data to save:', processedProfile);

      // Simulate a small delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 500));

      if (processedProfile.id) {
        // Update existing profile
        setMyProfiles(prev => prev.map(p => p.id === processedProfile.id ? { ...processedProfile, updatedAt: Date.now() } : p));
        
        setNotifications(prev => [...prev, { 
          id: Date.now(), 
          message: `Profile "${processedProfile.name}" updated successfully!`, 
          type: 'success',
          timestamp: Date.now()
        }]);
      } else {
        // Create new profile
        const newProfile = { 
          ...processedProfile, 
          id: `prof${Date.now()}`, 
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        setMyProfiles(prev => [...prev, newProfile]);
        
        setNotifications(prev => [...prev, { 
          id: Date.now(), 
          message: `Profile "${newProfile.name}" created successfully!`, 
          type: 'success',
          timestamp: Date.now()
        }]);
      }
      
      setActiveScreen('dashboard');
      
    } catch (err) {
      console.error('Error in saveProfile:', err);
      throw err; // Re-throw to let the component handle it
    }
  }, []);

  // Enhanced contact receiving with validation and video playback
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
      
      // Add the contact to received contacts
      setReceivedContacts(prev => [...prev, newContact]);
      
      // Show success notification
      setNotifications(prev => [...prev, { 
        id: Date.now(), 
        message: `New contact received: ${newContact.name}`, 
        type: 'success',
        timestamp: Date.now()
      }]);
      
      // Return success for the save operation
      return Promise.resolve(newContact);
      
    } catch (err) {
      handleError(err.message);
      return Promise.reject(err);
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
    handleError,
    setActiveScreen // Expose setActiveScreen to components that need it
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
    handleError,
    setActiveScreen
  ]);

  // Auto-clear old notifications (older than 24 hours)
  useEffect(() => {
    const interval = setInterval(() => {
      const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);
      setNotifications(prev => prev.filter(notif => notif.timestamp > oneDayAgo));
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  // Test video recording function
  const testVideoRecording = async () => {
    try {
      console.log('=== TESTING VIDEO RECORDING ===');
      
      // Check browser support
      if (typeof MediaRecorder === 'undefined') {
        alert('MediaRecorder not supported in this browser');
        return;
      }
      
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('getUserMedia not supported in this browser');
        return;
      }
      
      // Request permissions
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      
      console.log('Stream obtained:', stream);
      
      // Create MediaRecorder
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
          console.log('Chunk received:', event.data.size);
        }
      };
      
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        console.log('Recording complete, blob size:', blob.size);
        setTestVideoUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };
      
      recorder.start();
      console.log('Recording started');
      
      // Stop after 5 seconds
      setTimeout(() => {
        recorder.stop();
        console.log('Recording stopped automatically');
      }, 5000);
      
    } catch (err) {
      console.error('Test recording error:', err);
      alert(`Recording test failed: ${err.message}`);
    }
  };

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
            
            {/* Test Video Recording Button - Only in development */}
            {process.env.NODE_ENV === 'development' && (
              <div className="mb-4 p-4 bg-yellow-100 border border-yellow-300 rounded-lg">
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">🧪 Video Recording Test</h3>
                <div className="flex flex-wrap gap-3 items-center">
                  <button
                    onClick={testVideoRecording}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-300"
                  >
                    Test Video Recording (5s)
                  </button>
                  {testVideoUrl && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-green-700">✓ Recording successful!</span>
                      <video 
                        controls 
                        className="w-32 h-24 rounded border"
                        src={testVideoUrl}
                      />
                    </div>
                  )}
                </div>
                <p className="text-xs text-yellow-700 mt-2">
                  This button tests video recording independently. Check browser console for detailed logs.
                </p>
              </div>
            )}
            
            <NotificationCenter /> {/* Displays transient notifications */}
            <hr className="my-6 border-gray-200" />
            {/* Render active screen component */}
            {activeScreen === 'dashboard' && <Dashboard />}
            {activeScreen === 'create-profile' && <ProfileEditor />}
            {activeScreen === 'edit-profile' && <ProfileEditor profile={myProfiles.find(p => p.id === selectedProfileId)} />}
            {activeScreen === 'share-profile' && <ShareProfile profile={myProfiles.find(p => p.id === selectedProfileId)} />}
            {activeScreen === 'receive-contact' && <ReceiveContact />}
            {activeScreen === 'features' && <FeaturesOverview />}
            {activeScreen === 'video-playback' && <VideoPlayer />}
            {activeScreen === 'contact-video-display' && <ContactVideoDisplay />}
          </div>
        )}
      </div>
      
      {/* Global Video Player Overlay */}
      <VideoPlayer />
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
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordingTimer, setRecordingTimer] = useState(null);

  // Get supported MIME types
  const getSupportedMimeType = () => {
    const types = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
      'video/mp4',
      'video/ogg;codecs=theora',
      'video/ogg'
    ];
    
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        console.log('Using MIME type:', type);
        return type;
      }
    }
    
    console.warn('No supported MIME type found, using default');
    return '';
  };

  // Start recording
  const startRecording = async () => {
    try {
      setError('');
      setRecordingTime(0);
      console.log('Starting video recording...'); // Debug log
      
      // Check if MediaRecorder is supported
      if (typeof MediaRecorder === 'undefined') {
        throw new Error('MediaRecorder is not supported in this browser');
      }
      
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('getUserMedia is not supported in this browser');
      }
      
      console.log('Browser supports video recording, requesting permissions...');
      
      // Request camera and microphone permissions
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 }, 
          height: { ideal: 720 },
          facingMode: 'user' // Use front camera
        }, 
        audio: true 
      });
      
      console.log('Permissions granted, stream obtained:', stream);
      console.log('Video tracks:', stream.getVideoTracks());
      console.log('Audio tracks:', stream.getAudioTracks());
      
      const mimeType = getSupportedMimeType();
      console.log('Selected MIME type:', mimeType);
      
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : {});
      console.log('MediaRecorder created:', recorder);
      
      const chunks = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
          console.log('Video chunk received:', event.data.size, 'bytes'); // Debug log
        }
      };
      
      recorder.onstop = () => {
        console.log('Recording stopped, processing chunks...');
        const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
        const url = URL.createObjectURL(blob);
        console.log('Video recording stopped, blob size:', blob.size, 'bytes'); // Debug log
        console.log('Blob created:', blob);
        console.log('URL created:', url);
        setVideoPreview(url);
        setRecordedChunks(chunks);
        onVideoRecorded(blob, url);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
        
        // Clear timer
        if (recordingTimer) {
          clearInterval(recordingTimer);
          setRecordingTimer(null);
        }
      };
      
      recorder.onerror = (event) => {
        console.error('MediaRecorder error:', event.error);
        setError('Recording error occurred. Please try again.');
        setIsRecording(false);
        stream.getTracks().forEach(track => track.stop());
      };
      
      recorder.onstart = () => {
        console.log('MediaRecorder started successfully');
      };
      
      console.log('Starting MediaRecorder...');
      recorder.start(1000); // Collect data every second
      setMediaRecorder(recorder);
      setIsRecording(true);
      
      // Start recording timer
      const timer = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      setRecordingTimer(timer);
      
      console.log('Video recording started successfully'); // Debug log
    } catch (err) {
      console.error('Error starting video recording:', err); // Debug log
      console.error('Error details:', {
        name: err.name,
        message: err.message,
        stack: err.stack
      });
      
      if (err.name === 'NotAllowedError') {
        setError('Camera/microphone access denied. Please allow permissions and try again.');
      } else if (err.name === 'NotFoundError') {
        setError('No camera or microphone found. Please check your device.');
      } else if (err.name === 'NotSupportedError') {
        setError('Video recording not supported in this browser. Please use upload instead.');
      } else if (err.name === 'NotReadableError') {
        setError('Camera/microphone is already in use by another application.');
      } else if (err.name === 'OverconstrainedError') {
        setError('Camera/microphone constraints not met. Please try again.');
      } else {
        setError(`Unable to access camera/microphone: ${err.message}`);
      }
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      console.log('Stopping video recording...'); // Debug log
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log('Video file selected:', file.name, file.size, 'bytes'); // Debug log
      
      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        setError('Video file size must be less than 50MB');
        return;
      }
      
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
      onVideoUploaded(file, url);
      setError('');
      console.log('Video file uploaded successfully'); // Debug log
    }
  };

  // Delete video
  const deleteVideo = () => {
    console.log('Deleting video...'); // Debug log
    setVideoPreview('');
    setRecordedChunks([]);
    onVideoRecorded(null, '');
    setError('');
    setRecordingTime(0);
  };

  // Format recording time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recordingTimer) {
        clearInterval(recordingTimer);
      }
      if (mediaRecorder && isRecording) {
        mediaRecorder.stop();
        mediaRecorder.stream?.getTracks().forEach(track => track.stop());
      }
    };
  }, [recordingTimer, mediaRecorder, isRecording]);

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
          <div className="flex items-center gap-3">
            <button
              onClick={stopRecording}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition duration-300 flex items-center gap-2"
            >
              <span className="w-3 h-3 bg-white rounded-full"></span>
              Stop Recording
            </button>
            <div className="px-3 py-2 bg-red-100 text-red-700 rounded-lg font-mono">
              {formatTime(recordingTime)}
            </div>
          </div>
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
      
      {/* Debug info */}
      {process.env.NODE_ENV === 'development' && (
        <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
          <p>Debug: Video preview: {videoPreview ? 'Yes' : 'No'}</p>
          <p>Debug: Recording: {isRecording ? 'Yes' : 'No'}</p>
          <p>Debug: Chunks: {recordedChunks.length}</p>
          <p>Debug: Recording time: {formatTime(recordingTime)}</p>
          <p>Debug: MediaRecorder supported: {typeof MediaRecorder !== 'undefined' ? 'Yes' : 'No'}</p>
          <p>Debug: getUserMedia supported: {navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? 'Yes' : 'No'}</p>
          
          {/* Test Button */}
          <button
            onClick={() => {
              console.log('=== VIDEO RECORDING DEBUG INFO ===');
              console.log('MediaRecorder available:', typeof MediaRecorder !== 'undefined');
              console.log('getUserMedia available:', !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia));
              console.log('Current state:', {
                isRecording,
                videoPreview,
                recordedChunks: recordedChunks.length,
                error
              });
              console.log('================================');
            }}
            className="mt-2 px-2 py-1 bg-blue-500 text-white text-xs rounded"
          >
            Debug Info
          </button>
        </div>
      )}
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
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error for this field when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle video recording
  const handleVideoRecorded = (blob, url) => {
    console.log('Video recorded:', { blob, url }); // Debug log
    setFormData({ 
      ...formData, 
      videoBlob: blob,
      videoUrl: url 
    });
  };

  // Handle video upload
  const handleVideoUploaded = (file, url) => {
    console.log('Video uploaded:', { file, url }); // Debug log
    setFormData({ 
      ...formData, 
      videoBlob: file,
      videoUrl: url 
    });
  };

  // Validate form data
  const validateForm = () => {
    const errors = {};
    
    if (!formData.name || !formData.name.trim()) {
      errors.name = 'Profile name is required';
    }
    
    if (!formData.email || !formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!formData.email.includes('@')) {
      errors.email = 'Please enter a valid email address';
    }
    
    // Phone validation (optional but if provided, should be valid)
    if (formData.phone && formData.phone.trim()) {
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
        errors.phone = 'Please enter a valid phone number';
      }
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      console.log('Submitting form data:', formData); // Debug log
      console.log('Video blob in form data:', formData.videoBlob); // Debug log
      
      // Pass the complete form data including videoBlob to saveProfile
      // The saveProfile function will handle converting the blob to a URL
      await saveProfile(formData);
      
    } catch (err) {
      console.error('Error saving profile:', err);
      setFormErrors({ submit: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">{profile ? 'Edit Profile' : 'Create New Profile'}</h2>
      
      {/* Display form-level errors */}
      {formErrors.submit && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {formErrors.submit}
        </div>
      )}
      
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
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name <span className="text-red-500">*</span>
          </label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            className={`w-full px-4 py-2 border rounded-lg ${
              formErrors.name ? 'border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
            }`}
            required 
          />
          {formErrors.name && (
            <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>
          )}
        </div>
        
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input 
            type="text" 
            id="title" 
            name="title" 
            value={formData.title} 
            onChange={handleChange} 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Company</label>
          <input 
            type="text" 
            id="company" 
            name="company" 
            value={formData.company} 
            onChange={handleChange} 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            value={formData.phone} 
            onChange={handleChange} 
            className={`w-full px-4 py-2 border rounded-lg ${
              formErrors.phone ? 'border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
            }`}
          />
          {formErrors.phone && (
            <p className="text-red-500 text-sm mt-1">{formErrors.phone}</p>
          )}
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            className={`w-full px-4 py-2 border rounded-lg ${
              formErrors.email ? 'border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
            }`}
            required 
          />
          {formErrors.email && (
            <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
          )}
        </div>
        
        <div>
          <label htmlFor="linkedin" className="block text-sm font-medium text-gray-700 mb-1">LinkedIn URL</label>
          <input 
            type="url" 
            id="linkedin" 
            name="linkedin" 
            value={formData.linkedin} 
            onChange={handleChange} 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" 
          />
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
            disabled={isSubmitting}
            className={`px-6 py-2 rounded-lg font-semibold transition duration-300 shadow-md ${
              isSubmitting 
                ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isSubmitting ? 'Saving...' : 'Save Profile'}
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
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              🎬 Video Introduction Preview
            </h3>
            <video 
              controls 
              className="w-full rounded-lg shadow-sm"
              src={profile.videoUrl}
            />
            <p className="text-sm text-gray-500 mt-2">
              This video will automatically play when someone saves your contact to their phone
            </p>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                <strong>✨ Auto-Play Feature:</strong> When someone scans your QR code and saves 
                your contact, this video will automatically start playing, giving them an 
                immediate personal introduction!
              </p>
            </div>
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
  const { receiveContact, navigateTo, setActiveScreen } = useContext(AppContext);
  // State for simulating incoming contact data
  const [simulatedContactData, setSimulatedContactData] = useState({
    name: '',
    title: '',
    company: '',
    phone: '',
    email: '',
    videoUrl: '' // Added video URL field
  });
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');
  const [contactSaved, setContactSaved] = useState(false);

  // Handle the simulated reception of a contact
  const handleSimulateReceive = () => {
    if (simulatedContactData.name && simulatedContactData.email) {
      // Create contact with video data
      const contactWithVideo = {
        ...simulatedContactData,
        videoUrl: simulatedContactData.videoUrl || 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4' // Default sample video if none provided
      };
      
      // Store the contact data for the integrated display
      localStorage.setItem('pendingContactWithVideo', JSON.stringify(contactWithVideo));
      
      // Show the integrated contact + video display
      setActiveScreen('contact-video-display');
      
      // Clear the form after simulation
      setSimulatedContactData({ name: '', title: '', company: '', phone: '', email: '', videoUrl: '' });
    } else {
      alert('Please enter at least Name and Email for the simulated contact.');
    }
  };

  // Handle input changes for the simulated contact form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSimulatedContactData({ ...simulatedContactData, [name]: value });
  };

  // Handle video playback completion
  const handleVideoEnded = () => {
    setShowVideoPlayer(false);
    setContactSaved(false);
  };

  // Handle video playback error
  const handleVideoError = () => {
    alert('Video playback failed. The contact was still saved successfully.');
    setShowVideoPlayer(false);
    setContactSaved(false);
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Receive New Contact</h2>
      <p className="text-gray-600 mb-6">
        (Simulate receiving a contact from another user, e.g., by scanning their QR code or clicking their link.)
      </p>

      {/* Video Player Modal - Shows after contact is saved */}
      {showVideoPlayer && currentVideoUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-full overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">
                🎬 Playing Video Introduction for {simulatedContactData.name || 'New Contact'}
              </h3>
              <button
                onClick={() => setShowVideoPlayer(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-4">
              <video
                controls
                autoPlay
                className="w-full max-h-96 rounded-lg shadow-lg"
                src={currentVideoUrl}
                onEnded={handleVideoEnded}
                onError={handleVideoError}
                onLoadedData={() => console.log('Video loaded successfully')}
              >
                Your browser does not support the video tag.
              </video>
              <div className="mt-4 text-center">
                <p className="text-gray-600 mb-2">
                  This video automatically plays when a contact is saved to your phone.
                </p>
                <button
                  onClick={() => setShowVideoPlayer(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
                >
                  Close Video
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
        <div>
          <label htmlFor="simVideoUrl" className="block text-sm font-medium text-gray-700 mb-1">Video URL (Optional)</label>
          <input type="url" id="simVideoUrl" name="videoUrl" value={simulatedContactData.videoUrl} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="e.g., https://example.com/video.mp4" />
          <p className="text-xs text-gray-500 mt-1">Leave empty to use default sample video</p>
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

// Create a vCard format string for the QR code
const generateVCard = (profile) => {
  let vcard = 'BEGIN:VCARD\n';
  vcard += 'VERSION:3.0\n';
  vcard += `FN:${profile.name}\n`;
  vcard += `N:${profile.name};;;\n`;
  
  if (profile.title) {
    vcard += `TITLE:${profile.title}\n`;
  }
  
  if (profile.company) {
    vcard += `ORG:${profile.company}\n`;
  }
  
  if (profile.phone) {
    vcard += `TEL;TYPE=WORK,VOICE:${profile.phone}\n`;
  }
  
  if (profile.email) {
    vcard += `EMAIL;TYPE=WORK,INTERNET:${profile.email}\n`;
  }
  
  if (profile.linkedin) {
    vcard += `URL:${profile.linkedin}\n`;
  }
  
  // Enhanced video support in vCard
  if (profile.videoUrl) {
    vcard += `URL;TYPE=VIDEO:${profile.videoUrl}\n`;
    vcard += `NOTE:Video Introduction Available\n`;
  }
  
  vcard += `NOTE:Shared via Share Contact App\n`;
  vcard += `REV:${new Date().toISOString()}\n`;
  vcard += 'END:VCARD';
  
  return vcard;
};

// Parse vCard format data
const parseVCard = (vcardText) => {
  const lines = vcardText.split('\n');
  const contact = {};
  
  lines.forEach(line => {
    if (line.startsWith('FN:')) {
      contact.name = line.substring(3);
    } else if (line.startsWith('TITLE:')) {
      contact.title = line.substring(6);
    } else if (line.startsWith('ORG:')) {
      contact.company = line.substring(4);
    } else if (line.startsWith('TEL;')) {
      const phoneMatch = line.match(/TEL[^:]*:(.+)/);
      if (phoneMatch) contact.phone = phoneMatch[1];
    } else if (line.startsWith('EMAIL;')) {
      const emailMatch = line.match(/EMAIL[^:]*:(.+)/);
      if (emailMatch) contact.email = emailMatch[1];
    } else if (line.startsWith('URL;')) {
      if (line.includes('TYPE=VIDEO')) {
        // Extract video URL
        const videoMatch = line.match(/URL[^:]*:(.+)/);
        if (videoMatch) contact.videoUrl = videoMatch[1];
      } else {
        // Extract LinkedIn or other URL
        const urlMatch = line.match(/URL[^:]*:(.+)/);
        if (urlMatch) contact.linkedin = urlMatch[1];
      }
    } else if (line.startsWith('NOTE:')) {
      if (line.includes('Video Introduction Available')) {
        // This note indicates video is available
        contact.hasVideo = true;
      }
    }
  });
  
  return contact;
};

// VideoPlayer component to handle global video playback
const VideoPlayer = () => {
  const { navigateTo } = useContext(AppContext);
  const [videoUrl, setVideoUrl] = useState('');
  const [contactName, setContactName] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Check for pending video contact
    const checkPendingVideo = () => {
      const pendingContact = localStorage.getItem('pendingVideoContact');
      if (pendingContact) {
        try {
          const contact = JSON.parse(pendingContact);
          if (contact.videoUrl) {
            setVideoUrl(contact.videoUrl);
            setContactName(contact.name || 'New Contact');
            setIsVisible(true);
            setIsPlaying(true);
            localStorage.removeItem('pendingVideoContact'); // Clear after loading
            
            // Auto-hide after video ends or user closes
            const videoElement = document.querySelector('#autoPlayVideo');
            if (videoElement) {
              videoElement.addEventListener('ended', () => {
                setTimeout(() => setIsVisible(false), 2000);
              });
            }
          }
        } catch (error) {
          console.error('Error parsing pending video contact:', error);
          localStorage.removeItem('pendingVideoContact');
        }
      }
    };

    // Check immediately and set up interval
    checkPendingVideo();
    const interval = setInterval(checkPendingVideo, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setIsPlaying(false);
    setVideoUrl('');
    setContactName('');
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
    // Auto-hide after 3 seconds
    setTimeout(() => setIsVisible(false), 3000);
  };

  if (!isVisible || !videoUrl) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-5xl w-full max-h-full overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">🎬</div>
            <div>
              <h3 className="text-xl font-bold">
                Video Introduction from {contactName}
              </h3>
              <p className="text-blue-100 text-sm">
                This video automatically plays when a contact is saved to your phone
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-white hover:text-gray-200 text-3xl font-bold transition-colors"
          >
            ×
          </button>
        </div>

        {/* Video Player */}
        <div className="p-6">
          <div className="relative">
            <video
              id="autoPlayVideo"
              controls
              autoPlay
              playsInline
              className="w-full max-h-96 rounded-lg shadow-lg"
              src={videoUrl}
              onEnded={handleVideoEnd}
              onError={() => {
                alert('Video playback failed. The contact was still saved successfully.');
                handleClose();
              }}
              onLoadedData={() => console.log('Video loaded successfully for auto-play')}
            >
              Your browser does not support the video tag.
            </video>
            
            {/* Video Status Indicator */}
            {isPlaying && (
              <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                ▶️ Playing
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex justify-center space-x-4">
            <button
              onClick={() => navigateTo('dashboard')}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition duration-300 font-semibold"
            >
              Go to Dashboard
            </button>
            <button
              onClick={handleClose}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
            >
              Close Video
            </button>
          </div>

          {/* Info Text */}
          <div className="mt-4 text-center text-gray-600">
            <p className="text-sm">
              💡 <strong>Pro Tip:</strong> This video automatically plays when you scan a QR code 
              or receive a contact that includes a video introduction. Perfect for making 
              memorable first impressions!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ContactVideoDisplay component to display contact info and video simultaneously
const ContactVideoDisplay = () => {
  const { navigateTo, receiveContact } = useContext(AppContext);
  const [contact, setContact] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const loadContactData = () => {
      const pendingContact = localStorage.getItem('pendingContactWithVideo');
      if (pendingContact) {
        try {
          const contactData = JSON.parse(pendingContact);
          setContact(contactData);
          setIsLoading(false);
          localStorage.removeItem('pendingContactWithVideo'); // Clear after loading
        } catch (e) {
          console.error('Error parsing contact data from localStorage:', e);
          setError('Failed to load contact data.');
          setIsLoading(false);
          localStorage.removeItem('pendingContactWithVideo');
        }
      } else {
        setError('No contact data found in localStorage.');
        setIsLoading(false);
      }
    };

    loadContactData();
  }, []);

  const handleSaveContact = async () => {
    if (!contact) return;
    
    setIsSaving(true);
    try {
      // Simulate saving to phone's native contact app
      console.log('Saving contact to phone:', contact);
      
      // Add the contact to our app's received contacts
      await receiveContact(contact);
      setIsSaved(true);
      
      // Simulate the native contact app save process
      setTimeout(() => {
        // Show success message
        alert(`✅ Contact "${contact.name}" has been saved to your phone's contact app!\n\nYou can now find them in your phone's contacts list.`);
        
        // Navigate back to dashboard
        navigateTo('dashboard');
      }, 1500);
      
    } catch (error) {
      console.error('Error saving contact:', error);
      alert('❌ Failed to save contact. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading contact information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center text-red-500">
          <p className="text-lg mb-4">{error}</p>
          <button
            onClick={() => navigateTo('dashboard')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!contact) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No contact data to display.</p>
          <button
            onClick={() => navigateTo('dashboard')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Save Button */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            New Contact Received
          </h1>
          
          {/* Save Contact Button - Top Right Corner */}
          <button
            onClick={handleSaveContact}
            disabled={isSaving || isSaved}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
              isSaved
                ? 'bg-green-500 text-white cursor-default'
                : isSaving
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
            }`}
          >
            {isSaved ? (
              <>
                <span className="text-lg">✓</span>
                <span>Saved!</span>
              </>
            ) : isSaving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Saving...</span>
              </>
            ) : (
              <>
                <span className="text-lg">✓</span>
                <span>Save Contact</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content - Contact Info and Video Side by Side */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Side - Contact Information */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                {contact.name ? contact.name.charAt(0).toUpperCase() : '?'}
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {contact.name || 'Unknown Name'}
              </h2>
              {contact.title && (
                <p className="text-lg text-gray-600 mb-1">{contact.title}</p>
              )}
              {contact.company && (
                <p className="text-gray-500">{contact.company}</p>
              )}
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {contact.phone && (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-blue-600 text-xl">📞</span>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-semibold text-gray-800">{contact.phone}</p>
                  </div>
                </div>
              )}

              {contact.email && (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-blue-600 text-xl">✉️</span>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-semibold text-gray-800">{contact.email}</p>
                  </div>
                </div>
              )}

              {contact.linkedin && (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-blue-600 text-xl">💼</span>
                  <div>
                    <p className="text-sm text-gray-500">LinkedIn</p>
                    <a 
                      href={contact.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      View Profile
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Save Contact Info */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 text-center">
                <strong>💡 Tip:</strong> Click the checkmark button in the top right corner to save this contact to your phone's contact app.
              </p>
            </div>
          </div>

          {/* Right Side - Video Player */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              🎬 Video Introduction
            </h3>
            
            {contact.videoUrl ? (
              <div className="space-y-4">
                <div className="relative">
                  <video
                    controls
                    autoPlay
                    playsInline
                    className="w-full rounded-lg shadow-lg"
                    src={contact.videoUrl}
                    onError={() => {
                      console.error('Video failed to load');
                    }}
                  >
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Video Status */}
                  <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    ▶️ Playing
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 text-center">
                  This video automatically plays when you receive the contact. 
                  Watch the introduction while reviewing the contact information.
                </p>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl text-gray-300 mb-4">🎥</div>
                <p className="text-gray-500">No video introduction available</p>
                <p className="text-sm text-gray-400 mt-2">
                  This contact doesn't include a video introduction
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigateTo('dashboard')}
            className="px-8 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition duration-300 shadow-md"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default App; 