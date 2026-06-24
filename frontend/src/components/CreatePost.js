import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const CreatePost = () => {
  const [caption, setCaption] = useState('');
  const [media, setMedia] = useState(null);
  const [songName, setSongName] = useState('Original Audio'); // नया सॉन्ग स्टेट
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!media) {
      setMessage('कृपया एक फोटो या वीडियो चुनें!');
      return;
    }

    const formData = new FormData();
    formData.append('caption', caption);
    formData.append('image', media);
    formData.append('songName', songName); // बैकएंड को सॉन्ग नेम भेजना
    formData.append('userId', '123'); 
    formData.append('user', '1234567890abcdef12345678'); 

    try {
      const response = await axios.post('http://127.0.0.1:5000/api/posts/create', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage(response.data.message);
      setTimeout(() => navigate('/'), 1500);
    } catch (error) {
      setMessage('अपलोड करने में गड़बड़ हुई!');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '30px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px', fontFamily: 'sans-serif' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>← Back to Home</Link>
      <h2>Create New Post / Reel</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Caption:</label>
          <input type="text" value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Write a caption..." style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        </div>

        {/* ट्रेंडिंग सॉन्ग ऐड करने का ऑप्शन */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>🎵 Add Music / Song:</label>
          <select value={songName} onChange={(e) => setSongName(e.target.value)} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}>
            <option value="Original Audio">Original Audio 🔊</option>
            <option value="Trending Blockbuster - Star Boy">Trending Blockbuster - Star Boy 🔥</option>
            <option value="Lo-fi Vibe - Chill Beats">Lo-fi Vibe - Chill Beats 🎧</option>
            <option value="Romantic Melodies - Shreya Ghoshal">Romantic Melodies - Shreya Ghoshal ❤️</option>
            <option value="Punjabi Hype - Diljit Dosanjh">Punjabi Hype - Diljit Dosanjh 🕺</option>
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Select File:</label>
          <input type="file" accept="image/*,video/*" onChange={(e) => setMedia(e.target.files[0])} style={{ width: '100%' }} />
        </div>

        <button type="submit" style={{ padding: '10px 20px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Post Now</button>
      </form>
      {message && <p style={{ marginTop: '15px', color: 'green', fontWeight: 'bold' }}>{message}</p>}
    </div>
  );
};

export default CreatePost;