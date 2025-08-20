import React from 'react';

const Profile = ({ userName = 'DEVARAJ' }) => (
  <div style={{ padding: '2rem' }}>
    <h2>Profile</h2>
    <p><strong>Name:</strong> {userName}</p>
    {/* Add more profile details here as needed */}
  </div>
);

export default Profile;