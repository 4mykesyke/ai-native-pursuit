import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// Mock the QR code components
jest.mock('qrcode.react', () => {
  return function MockQRCode({ value }) {
    return <div data-testid="qr-code" data-value={value}>QR Code: {value}</div>;
  };
});

jest.mock('react-qr-code', () => {
  return function MockQRCodeReact({ value }) {
    return <div data-testid="qr-code-react" data-value={value}>QR Code React: {value}</div>;
  };
});

describe('Share Contact App', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('Authentication', () => {
    test('renders login screen by default', () => {
      render(<App />);
      
      expect(screen.getByText('Login to My Share Contact App')).toBeInTheDocument();
      expect(screen.getByLabelText('Username')).toBeInTheDocument();
      expect(screen.getByLabelText('Password')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
    });

    test('switches to register mode', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await user.click(screen.getByText('Register now'));
      
      expect(screen.getByText('Register to My Share Contact App')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Register' })).toBeInTheDocument();
    });

    test('switches back to login mode', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await user.click(screen.getByText('Register now'));
      await user.click(screen.getByText('Login here'));
      
      expect(screen.getByText('Login to My Share Contact App')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
    });

    test('logs in successfully with valid credentials', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
        expect(screen.getByText('Welcome, testuser!')).toBeInTheDocument();
      });
    });

    test('shows error for invalid login', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await user.type(screen.getByLabelText('Username'), 'invalid');
      await user.type(screen.getByLabelText('Password'), 'invalid');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('Invalid username or password')).toBeInTheDocument();
      });
    });

    test('logs out successfully', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login first
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
      });
      
      // Logout
      await user.click(screen.getByRole('button', { name: 'Logout' }));
      
      await waitFor(() => {
        expect(screen.getByText('Login to My Share Contact App')).toBeInTheDocument();
      });
    });
  });

  describe('Dashboard', () => {
    beforeEach(async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login before each test
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
      });
    });

    test('displays dashboard sections', () => {
      expect(screen.getByText('My Profiles')).toBeInTheDocument();
      expect(screen.getByText('Received Contacts')).toBeInTheDocument();
      expect(screen.getByText('Add New Profile')).toBeInTheDocument();
      expect(screen.getByText('Receive New Contact')).toBeInTheDocument();
    });

    test('shows demo profiles', () => {
      expect(screen.getByText('Alice Smith (Professional)')).toBeInTheDocument();
      expect(screen.getByText('Alice Smith (Personal)')).toBeInTheDocument();
    });

    test('shows demo contacts', () => {
      expect(screen.getByText('Bob Johnson')).toBeInTheDocument();
      expect(screen.getByText('Charlie Brown')).toBeInTheDocument();
    });

    test('navigates to features page', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByRole('button', { name: 'Features' }));
      
      expect(screen.getByText('App Features Overview')).toBeInTheDocument();
      expect(screen.getByText('Phase 1: Core Exchange (MVP)')).toBeInTheDocument();
      expect(screen.getByText('Phase 2: Smart Networker')).toBeInTheDocument();
      expect(screen.getByText('Phase 3: Connected Ecosystem (Future)')).toBeInTheDocument();
    });

    test('returns to dashboard from features', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByRole('button', { name: 'Features' }));
      await user.click(screen.getByRole('button', { name: 'Back to Dashboard' }));
      
      expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
    });
  });

  describe('Profile Management', () => {
    beforeEach(async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login before each test
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
      });
    });

    test('navigates to create profile page', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByText('Add New Profile'));
      
      expect(screen.getByText('Create New Profile')).toBeInTheDocument();
      expect(screen.getByLabelText('Profile Type')).toBeInTheDocument();
      expect(screen.getByLabelText('Name')).toBeInTheDocument();
      expect(screen.getByLabelText('Title')).toBeInTheDocument();
      expect(screen.getByLabelText('Company')).toBeInTheDocument();
      expect(screen.getByLabelText('Phone')).toBeInTheDocument();
      expect(screen.getByLabelText('Email')).toBeInTheDocument();
      expect(screen.getByLabelText('LinkedIn URL')).toBeInTheDocument();
    });

    test('creates a new professional profile', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByText('Add New Profile'));
      
      // Fill in profile details
      await user.selectOptions(screen.getByLabelText('Profile Type'), 'Professional');
      await user.type(screen.getByLabelText('Name'), 'John Doe');
      await user.type(screen.getByLabelText('Title'), 'Software Engineer');
      await user.type(screen.getByLabelText('Company'), 'Tech Corp');
      await user.type(screen.getByLabelText('Phone'), '555-123-4567');
      await user.type(screen.getByLabelText('Email'), 'john@techcorp.com');
      await user.type(screen.getByLabelText('LinkedIn URL'), 'linkedin.com/in/johndoe');
      
      await user.click(screen.getByRole('button', { name: 'Save Profile' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
        expect(screen.getByText('John Doe (Professional)')).toBeInTheDocument();
      });
    });

    test('validates required fields', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByText('Add New Profile'));
      
      // Try to save without filling required fields
      await user.click(screen.getByRole('button', { name: 'Save Profile' }));
      
      // Should stay on the create profile page
      expect(screen.getByText('Create New Profile')).toBeInTheDocument();
    });

    test('cancels profile creation', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByText('Add New Profile'));
      await user.click(screen.getByRole('button', { name: 'Cancel' }));
      
      expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
    });

    test('edits existing profile', async () => {
      const user = userEvent.setup();
      
      // Click edit on first profile
      const editButtons = screen.getAllByText('Edit');
      await user.click(editButtons[0]);
      
      expect(screen.getByText('Edit Profile')).toBeInTheDocument();
      
      // Modify the name
      const nameInput = screen.getByLabelText('Name');
      await user.clear(nameInput);
      await user.type(nameInput, 'Alice Smith Updated');
      
      await user.click(screen.getByRole('button', { name: 'Save Profile' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
        expect(screen.getByText('Alice Smith Updated (Professional)')).toBeInTheDocument();
      });
    });
  });

  describe('Contact Sharing', () => {
    beforeEach(async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login before each test
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
      });
    });

    test('navigates to share profile page', async () => {
      const user = userEvent.setup();
      
      const shareButtons = screen.getAllByText('Share');
      await user.click(shareButtons[0]);
      
      expect(screen.getByText('Share Alice Smith\'s (Professional) Profile')).toBeInTheDocument();
    });

    test('displays QR code for sharing', async () => {
      const user = userEvent.setup();
      
      const shareButtons = screen.getAllByText('Share');
      await user.click(shareButtons[0]);
      
      expect(screen.getByText('Scan QR Code')).toBeInTheDocument();
      expect(screen.getByTestId('qr-code')).toBeInTheDocument();
    });

    test('displays shareable link', async () => {
      const user = userEvent.setup();
      
      const shareButtons = screen.getAllByText('Share');
      await user.click(shareButtons[0]);
      
      expect(screen.getByText('Share Link')).toBeInTheDocument();
      expect(screen.getByDisplayValue(/https:\/\/mysharecontact\.app\/share\?id=/)).toBeInTheDocument();
    });

    test('copies share link to clipboard', async () => {
      const user = userEvent.setup();
      
      // Mock clipboard API
      const mockWriteText = jest.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: mockWriteText,
        },
        writable: true,
        configurable: true,
      });
      
      const shareButtons = screen.getAllByText('Share');
      await user.click(shareButtons[0]);
      
      await user.click(screen.getByRole('button', { name: 'Copy' }));
      
      // Wait for the async clipboard operation
      await waitFor(() => {
        expect(mockWriteText).toHaveBeenCalled();
      });
    });
  });

  describe('Contact Receiving', () => {
    beforeEach(async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login before each test
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
      });
    });

    test('navigates to receive contact page', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByText('Receive New Contact'));
      
      expect(screen.getByText('Receive New Contact')).toBeInTheDocument();
      expect(screen.getByLabelText('Name')).toBeInTheDocument();
      expect(screen.getByLabelText('Title')).toBeInTheDocument();
      expect(screen.getByLabelText('Company')).toBeInTheDocument();
      expect(screen.getByLabelText('Phone')).toBeInTheDocument();
      expect(screen.getByLabelText('Email')).toBeInTheDocument();
    });

    test('simulates receiving a contact', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByText('Receive New Contact'));
      
      // Fill in contact details
      await user.type(screen.getByLabelText('Name'), 'Jane Smith');
      await user.type(screen.getByLabelText('Title'), 'Marketing Manager');
      await user.type(screen.getByLabelText('Company'), 'Marketing Inc');
      await user.type(screen.getByLabelText('Phone'), '555-987-6543');
      await user.type(screen.getByLabelText('Email'), 'jane@marketinginc.com');
      
      await user.click(screen.getByRole('button', { name: 'Simulate Receive Contact' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
        expect(screen.getByText('Jane Smith')).toBeInTheDocument();
      });
    });

    test('validates required fields for contact receiving', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByText('Receive New Contact'));
      
      // Try to submit without filling required fields
      await user.click(screen.getByRole('button', { name: 'Simulate Receive Contact' }));
      
      // Should stay on the receive contact page
      expect(screen.getByText('Receive New Contact')).toBeInTheDocument();
    });
  });

  describe('Contact Updates', () => {
    beforeEach(async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login before each test
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
      });
    });

    test('simulates contact updates', async () => {
      const user = userEvent.setup();
      
      const updateButtons = screen.getAllByText('Simulate Update');
      await user.click(updateButtons[0]);
      
      await waitFor(() => {
        expect(screen.getByText(/profile has been updated/)).toBeInTheDocument();
      });
    });
  });

  describe('Notifications', () => {
    beforeEach(async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login before each test
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
      });
    });

    test('shows notifications for new contacts', async () => {
      const user = userEvent.setup();
      
      await user.click(screen.getByText('Receive New Contact'));
      
      await user.type(screen.getByLabelText('Name'), 'Test Contact');
      await user.type(screen.getByLabelText('Email'), 'test@example.com');
      
      await user.click(screen.getByRole('button', { name: 'Simulate Receive Contact' }));
      
      await waitFor(() => {
        expect(screen.getByText(/New contact received/)).toBeInTheDocument();
      });
    });

    test('shows notifications for profile updates', async () => {
      const user = userEvent.setup();
      
      const updateButtons = screen.getAllByText('Simulate Update');
      await user.click(updateButtons[0]);
      
      await waitFor(() => {
        expect(screen.getByText(/profile has been updated/)).toBeInTheDocument();
      });
    });
  });

  describe('Responsive Design', () => {
    test('renders correctly on mobile viewport', async () => {
      // Mock window.innerWidth for mobile
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      });

      const user = userEvent.setup();
      render(<App />);
      
      // Login
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
        expect(screen.getByText('My Profiles')).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    test('has proper form labels', () => {
      render(<App />);
      
      expect(screen.getByLabelText('Username')).toBeInTheDocument();
      expect(screen.getByLabelText('Password')).toBeInTheDocument();
    });

    test('has proper button text', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login first
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Features' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Logout' })).toBeInTheDocument();
      });
    });

    test('has proper heading structure', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login first
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'My Share Contact App' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'My Profiles' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Received Contacts' })).toBeInTheDocument();
      });
    });
  });

  describe('Error Handling', () => {
    test('handles invalid login gracefully', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      await user.type(screen.getByLabelText('Username'), 'invalid');
      await user.type(screen.getByLabelText('Password'), 'invalid');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('Invalid username or password')).toBeInTheDocument();
      });
    });

    test('handles form validation', async () => {
      const user = userEvent.setup();
      render(<App />);
      
      // Login first
      await user.type(screen.getByLabelText('Username'), 'testuser');
      await user.type(screen.getByLabelText('Password'), 'testpass');
      await user.click(screen.getByRole('button', { name: 'Login' }));
      
      await waitFor(() => {
        expect(screen.getByText('My Share Contact App')).toBeInTheDocument();
      });
      
      // Try to create profile without required fields
      await user.click(screen.getByText('Add New Profile'));
      await user.click(screen.getByRole('button', { name: 'Save Profile' }));
      
      // Should stay on profile creation page
      expect(screen.getByText('Create New Profile')).toBeInTheDocument();
    });
  });
}); 