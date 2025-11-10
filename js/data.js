// data.js - Initialize default data structure
function initializeData() {
  // Clear existing data (do this only once)
  localStorage.removeItem('hospitalData');
  // Check if data already exists
  if (!localStorage.getItem('hospitalData')) {
    const initialData = {
      doctors: [
        { 
          id: 1, 
          name: "Dr. Yogendra Gupta", 
          department: "Cardiology", 
          email: "yogendra@istmedical.com",
          password: "doc123",
          qualification: "MBBS, MD (Cardiology)",
          experience: "15 years",
          available: true,
          schedule: "Mon-Fri, 9AM-5PM"
        },
        { 
          id: 2, 
          name: "Dr. Priya Sharma", 
          department: "Neurology", 
          email: "priya@istmedical.com",
          password: "doc123",
          qualification: "MBBS, DM (Neurology)",
          experience: "12 years",
          available: true,
          schedule: "Mon-Sat, 10AM-4PM"
        },
        { 
          id: 3, 
          name: "Dr. Rajesh Kumar", 
          department: "Orthopedics", 
          email: "rajesh@istmedical.com",
          password: "doc123",
          qualification: "MBBS, MS (Orthopedics)",
          experience: "10 years",
          available: true,
          schedule: "Tue-Sat, 9AM-3PM"
        },
        { 
          id: 4, 
          name: "Dr. Sneha Patel", 
          department: "Pediatrics", 
          email: "sneha@istmedical.com",
          password: "doc123",
          qualification: "MBBS, DCH",
          experience: "8 years",
          available: true,
          schedule: "Mon-Fri, 8AM-2PM"
        },
        { 
          id: 5, 
          name: "Dr. Amit Verma", 
          department: "General Surgery", 
          email: "amit@istmedical.com",
          password: "doc123",
          qualification: "MBBS, MS (Surgery)",
          experience: "18 years",
          available: true,
          schedule: "Mon-Sat, 10AM-6PM"
        },
        { 
          id: 6, 
          name: "Dr. Meera Singh", 
          department: "Gynecology", 
          email: "meera@istmedical.com",
          password: "doc123",
          qualification: "MBBS, MS (Obs & Gynae)",
          experience: "14 years",
          available: true,
          schedule: "Mon-Fri, 9AM-4PM"
        }
      ],
      patients: [],
      appointments: [],
      invoices: [],
      suggestions: [],
      seatBookings: [],
      session: null
    };
    
    localStorage.setItem('hospitalData', JSON.stringify(initialData));
  }
}

// Get all data
function getData() {
  const data = localStorage.getItem('hospitalData');
  return data ? JSON.parse(data) : null;
}

// Save data
function saveData(data) {
  localStorage.setItem('hospitalData', JSON.stringify(data));
}

// Function to update doctor information
function updateDoctor(doctorId, updateData) {
  const data = getData();
  const doctorIndex = data.doctors.findIndex(doc => doc.id === doctorId);
  
  if (doctorIndex !== -1) {
    data.doctors[doctorIndex] = {
      ...data.doctors[doctorIndex],
      ...updateData
    };
    saveData(data);
    return true;
  }
  return false;
}

// Initialize on load
initializeData();
