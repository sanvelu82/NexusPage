// API Service for NEXUS '26 Authentication
// Replace BASE_URL with your actual API endpoint

const BASE_URL = 'https://api.nexus26.svvhitech.edu'; // Update this with actual API URL

/**
 * Student/Parent Login API
 * @param {Object} credentials - { regNo: string, dob: string }
 * @returns {Promise} - Login response
 */
export const studentLogin = async (credentials) => {
  try {
    const response = await fetch(`${BASE_URL}/api/student/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        registrationNumber: credentials.regNo,
        dateOfBirth: credentials.dob,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    return data;
  } catch (error) {
    console.error('Student login error:', error);
    throw error;
  }
};

/**
 * Staff Login API
 * @param {Object} credentials - { username: string, password: string }
 * @returns {Promise} - Login response
 */
export const staffLogin = async (credentials) => {
  try {
    const response = await fetch(`${BASE_URL}/api/staff/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: credentials.username,
        password: credentials.password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    return data;
  } catch (error) {
    console.error('Staff login error:', error);
    throw error;
  }
};

/**
 * Mock login functions for development/testing
 * Remove these in production and use actual API calls
 */
export const mockStudentLogin = async (credentials) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Mock validation
  if (credentials.regNo && credentials.dob) {
    // Simulate successful login
    return {
      success: true,
      message: 'Login successful',
      data: {
        studentName: 'Demo Student',
        class: '10-A',
        registrationNumber: credentials.regNo,
        pickupPersons: [
          { name: 'Parent 1', relation: 'Mother', verified: true },
          { name: 'Parent 2', relation: 'Father', verified: true },
        ],
      },
    };
  }

  throw new Error('Invalid credentials');
};

export const mockStaffLogin = async (credentials) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Mock validation
  if (credentials.username && credentials.password) {
    // Simulate successful login
    return {
      success: true,
      message: 'Login successful',
      data: {
        staffName: 'Demo Staff',
        role: 'Coordinator',
        department: 'Safety & Verification',
      },
    };
  }

  throw new Error('Invalid credentials');
};
