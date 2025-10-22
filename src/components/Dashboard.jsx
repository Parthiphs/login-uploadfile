import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [uploading, setUploading] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const handleUpload = async () => {
    const fileInput = document.getElementById('fileInput');

    if (fileInput.files.length === 0) {
      alert('⚠️ Please select at least one file to upload.');
      return;
    }

    const allowedExtensions = ['csv', 'pdf'];
    const files = Array.from(fileInput.files); // Convert FileList to Array

    // Validate all files
    for (const file of files) {
      const fileExtension = file.name.split('.').pop().toLowerCase();
      if (!allowedExtensions.includes(fileExtension)) {
        alert(`❌ Invalid file type detected: ${file.name}. Only .csv and .pdf are allowed.`);
        fileInput.value = '';
        return;
      }
    }

    // Prepare FormData for multiple files
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file)); // 'files' is the key name

    try {
      setUploading(true);

      // Example API endpoint (change this to your backend URL)
      const response = await fetch('https://httpbin.org/post', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        alert(`✅ ${files.length} file(s) uploaded successfully!`);
        console.log('Server Response:', data);
      } else {
        alert('❌ Upload failed! Server returned an error.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('⚠️ Failed to upload. Please check your network or API URL.');
    } finally {
      setUploading(false);
      fileInput.value = ''; // Reset input after upload
    }
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-content">
          <h1 className="nav-title">Dashboard</h1>
          <div className="nav-user">
            <span className="user-info">
              Welcome, {user?.name || user?.email}
            </span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="welcome-section">
            <h2>Welcome to Your Dashboard!</h2>
            <p>You have successfully logged in to your account.</p>
          </div>

          <div className="dashboard-grid">
            <div className="upload-container">
              <h2 className="upload-tex">Upload Your Files</h2>
              <form className="upload-fun" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="file"
                  id="fileInput"
                  accept=".csv, .pdf"
                  multiple // <-- Allow multiple files
                />
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={uploading}
                >
                  {uploading ? 'Uploading...' : 'Upload'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
