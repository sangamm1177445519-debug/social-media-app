import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';

// ==========================================
// 1. NAVBAR COMPONENT
// ==========================================
const Navbar = ({ searchQuery, setSearchQuery, notifications, clearNotifications }) => {
  const username = "Sangam_Maurya";
  const [showNotifPanel, setShowNotifPanel] = useState(false);

  return (
    <>
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '15px 30px', background: '#333', color: '#fff', fontFamily: 'sans-serif',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '20px', fontWeight: 'bold' }}>SocialApp</Link>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 Search users..." 
            style={{ padding: '6px 12px 6px 30px', borderRadius: '20px', border: 'none', width: '180px', fontSize: '14px', outline: 'none' }}
          />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ fontWeight: 'bold', color: '#00ccff', display: 'flex', alignItems: 'center', gap: '4px' }}>
            @{username} <span title="Developer Badge" style={{ background: '#007bff', color: '#fff', fontSize: '10px', padding: '2px 6px', borderRadius: '10px', fontWeight: 'bold' }}>DEV 🚀</span>
          </span>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
          <Link to="/messages" style={{ color: '#fff', textDecoration: 'none' }}>💬 Messages</Link>
          <Link to="/create" style={{ color: '#fff', textDecoration: 'none', background: '#007bff', padding: '5px 10px', borderRadius: '4px' }}>+ New Post</Link>
          
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setShowNotifPanel(true)}>
            <span style={{ fontSize: '20px' }}>🔔</span>
            {notifications.length > 0 && (
              <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#ff4d4d', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '10px', fontWeight: 'bold' }}>
                {notifications.length}
              </span>
            )}
          </div>

          <Link to="/profile" style={{ color: '#fff', textDecoration: 'none' }}>👤 Profile</Link>
        </div>
      </nav>

      {showNotifPanel && (
        <div style={{
          position: 'fixed', top: 0, right: 0, width: '350px', height: '100vh',
          background: '#fff', color: '#333', boxShadow: '-4px 0 15px rgba(0,0,0,0.2)',
          zIndex: 1000, display: 'flex', flexDirection: 'column', fontFamily: 'sans-serif'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderBottom: '1px solid #eee' }}>
            <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold' }}>Notifications</h3>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              {notifications.length > 0 && <button onClick={clearNotifications} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', fontSize: '13px' }}>Clear All</button>}
              <button onClick={() => setShowNotifPanel(false)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>×</button>
            </div>
          </div>
          <div style={{ flex: 1, padding: '15px', overflowY: 'auto' }}>
            {notifications.length === 0 ? <p style={{ textAlign: 'center', color: '#888', marginTop: '50px' }}>No new notifications.</p> : 
              notifications.map((notif) => (
                <div key={notif.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 8px', borderBottom: '1px solid #f5f5f5', borderRadius: '6px', background: '#fafafa', marginBottom: '8px' }}>
                  <span>{notif.type === 'like' ? '❤️' : notif.type === 'comment' ? '💬' : notif.type === 'view' ? '👁️' : '🤝'}</span>
                  <span style={{ fontSize: '13px' }}>{notif.text}</span>
                </div>
              ))
            }
          </div>
        </div>
      )}
    </>
  );
};

// ==========================================
// 2. STORIES BAR COMPONENT
// ==========================================
const StoriesBar = () => {
  const [stories, setStories] = useState([
    { id: 1, username: 'Rahul', media: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500', viewed: false },
    { id: 2, username: 'Amit', media: 'https://www.w3schools.com/html/mov_bbb.mp4', viewed: false }
  ]);
  const [activeStory, setActiveStory] = useState(null);
  const isVideoUrl = (url) => url && (url.endsWith('.mp4') || url.includes('.mp4'));

  return (
    <div style={{ fontFamily: 'sans-serif', marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', padding: '10px 0', borderBottom: '1px solid #ddd' }}>
        <div style={{ textAlign: 'center', cursor: 'pointer', flexShrink: 0 }} onClick={() => { const url = prompt("अपनी स्टोरी का URL डालें:"); if(url) setStories([{id:Date.now(), username:'Sangam_Maurya', media:url, viewed:false}, ...stories]) }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#007bff', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', border: '2px solid #fff', boxShadow: '0 0 0 2px #007bff' }}>+</div>
          <div style={{ fontSize: '12px', marginTop: '5px' }}>Your Story</div>
        </div>
        {stories.map(story => (
          <div key={story.id} style={{ textAlign: 'center', cursor: 'pointer', flexShrink: 0 }} onClick={() => { setActiveStory(story); setStories(stories.map(s => s.id === story.id ? { ...s, viewed: true } : s)); }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff', boxShadow: story.viewed ? '0 0 0 2px #ccc' : '0 0 0 2px #ff4500' }}>{isVideoUrl(story.media) ? '📹' : '👤'}</div>
            <div style={{ fontSize: '12px', marginTop: '5px' }}>{story.username}</div>
          </div>
        ))}
      </div>
      {activeStory && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <button onClick={() => setActiveStory(null)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: '#fff', fontSize: '30px', cursor: 'pointer' }}>×</button>
          {isVideoUrl(activeStory.media) ? <video src={activeStory.media} autoPlay controls style={{ maxWidth: '90%', maxHeight: '70vh' }} /> : <img src={activeStory.media} alt="Story" style={{ maxWidth: '90%', maxHeight: '70vh' }} />}
        </div>
      )}
    </div>
  );
};

// ==========================================
// 3. POST CARD COMPONENT
// ==========================================
const PostCard = ({ post, addNotification, updatePostStats, onAddComment }) => {
  const [liked, setLiked] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const postAuthor = post.username || "Sangam_Maurya"; 
  const isVideoFile = post.image && (post.image.endsWith('.mp4') || post.image.endsWith('.webm') || post.image.endsWith('.ogg'));

  const getUploadingTime = (dateString) => {
    const postDate = new Date(dateString);
    const now = new Date();
    const diffMins = Math.floor((now - postDate) / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return postDate.toLocaleDateString();
  };

  const handleVideoPlay = () => {
    if (!post.hasWatched) {
      const updatedViews = (post.views || 0) + 1;
      updatePostStats(post._id, post.likes || 0, updatedViews, true);
    }
  };

  const handleLike = () => {
    let currentLikes = post.likes || 0;
    if (!liked) {
      currentLikes += 1;
      addNotification('like', `@Sangam_Maurya ने आपकी POST को लाइक किया!`);
    } else {
      currentLikes -= 1;
    }
    setLiked(!liked);
    updatePostStats(post._id, currentLikes, post.views || 0, post.hasWatched);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onAddComment(post._id, 'Sangam_Maurya', commentInput);
    setCommentInput('');
  };

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '10px', marginBottom: '20px', background: '#fff', overflow: 'hidden', fontFamily: 'sans-serif' }}>
      <div style={{ padding: '10px 15px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontWeight: 'bold' }}>@{postAuthor}</span>
          {post.songName && <div style={{ fontSize: '11px', color: '#007bff', marginTop: '2px' }}>🎵 {post.songName}</div>}
        </div>
        <small style={{ color: '#999', fontSize: '12px' }}>{getUploadingTime(post.createdAt)}</small>
      </div>

      {isVideoFile ? (
        <div style={{ position: 'relative' }}>
          <video src={post.image} controls onPlay={handleVideoPlay} style={{ width: '100%', maxHeight: '500px', background: '#000' }} />
          <div style={{ position: 'absolute', bottom: '15px', left: '15px', background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>👁️ {post.views || 0} views</div>
        </div>
      ) : (
        <img src={post.image} alt="Post" style={{ width: '100%', maxHeight: '500px', objectFit: 'cover' }} />
      )}

      <div style={{ padding: '10px 15px 0 15px', display: 'flex', gap: '15px' }}>
        <button onClick={handleLike} style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer', color: liked ? '#ff4d4d' : '#333', padding: 0 }}>{liked ? '❤️' : '🖤'}</button>
        <button onClick={() => alert('Link copied!')} style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer', padding: 0 }}>🔗</button>
      </div>

      <div style={{ padding: '5px 15px', fontWeight: 'bold', fontSize: '14px' }}>{post.likes || 0} likes</div>
      <div style={{ padding: '0 15px 10px 15px' }}>
        <p style={{ margin: '0 0 10px 0' }}><strong>@{postAuthor}:</strong> {post.caption}</p>
        
        <div style={{ maxHeight: '100px', overflowY: 'auto', background: '#f9f9f9', padding: '8px', borderRadius: '6px', marginBottom: '10px' }}>
          {(post.commentsList || []).map((c, i) => (
            <div key={i} style={{ fontSize: '12px', marginBottom: '4px' }}><strong>@{c.username}: </strong>{c.text}</div>
          ))}
        </div>

        <form onSubmit={handleCommentSubmit} style={{ display: 'flex', gap: '5px' }}>
          <input type="text" value={commentInput} onChange={(e) => setCommentInput(e.target.value)} placeholder="Add a comment..." style={{ flex: 1, padding: '6px 10px', borderRadius: '20px', border: '1px solid #ccc', fontSize: '13px' }} />
          <button type="submit" style={{ background: 'none', border: 'none', color: '#007bff', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer' }}>Post</button>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// 4. HOME FEED COMPONENT
// ==========================================
const Home = ({ searchQuery, posts, addNotification, updatePostStats, onAddComment }) => {
  const filteredPosts = posts.filter(post => {
    const author = (post.username || "Sangam_Maurya").toLowerCase();
    const caption = (post.caption || "").toLowerCase();
    return author.includes(searchQuery.toLowerCase()) || caption.includes(searchQuery.toLowerCase());
  });

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '0 15px' }}>
      <StoriesBar />
      {filteredPosts.length === 0 ? <p style={{ textAlign: 'center', color: '#666' }}>🔍 कोई पोस्ट नहीं मिली।</p> : 
        filteredPosts.map(post => (
          <PostCard key={post._id} post={post} addNotification={addNotification} updatePostStats={updatePostStats} onAddComment={onAddComment} />
        ))
      }
    </div>
  );
};

// ==========================================
// 5. PROFILE COMPONENT
// ==========================================
const Profile = ({ posts }) => {
  const userDetails = {
    name: "Sangam Maurya",
    username: "Sangam_Maurya",
    bio: "MERN Stack Developer 🚀 | Tech Enthusiast 🔥",
    followers: "99K",
    following: "340"
  };

  const myPosts = posts.filter(post => !post.username || post.username === "Sangam_Maurya");

  return (
    <div style={{ maxWidth: '800px', margin: '30px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px', borderBottom: '1px solid #dbdbdb', paddingBottom: '30px', marginBottom: '20px' }}>
        <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#444', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '60px' }}>👨‍💻</div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <h2 style={{ margin: '0', fontWeight: '300', fontSize: '28px' }}>{userDetails.username}</h2>
            <span style={{ background: '#007bff', color: '#fff', fontSize: '12px', padding: '4px 10px', borderRadius: '20px', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              Developer 🚀
            </span>
          </div>
          <div style={{ display: 'flex', gap: '30px', margin: '15px 0', fontSize: '16px' }}>
            <span><strong>{myPosts.length}</strong> posts</span>
            <span><strong>{userDetails.followers}</strong> followers</span>
            <span><strong>{userDetails.following}</strong> following</span>
          </div>
          <div>
            <strong style={{ display: 'block' }}>{userDetails.name}</strong>
            <p style={{ margin: '5px 0 0 0', color: '#555' }}>{userDetails.bio}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
        {myPosts.length === 0 ? (
          <p style={{ gridColumn: 'span 3', textAlign: 'center', color: '#999' }}>कोई पोस्ट नहीं मिली।</p>
        ) : (
          myPosts.map(post => {
            const isVideo = post.image && (post.image.endsWith('.mp4') || post.image.endsWith('.webm') || post.image.endsWith('.ogg'));
            return (
              <div key={post._id} style={{ position: 'relative', height: '240px', background: '#000', borderRadius: '4px', overflow: 'hidden' }}>
                {isVideo ? <video src={post.image} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} /> : <img src={post.image} alt="Grid post" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                {isVideo && <span style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '18px' }}>📹</span>}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0, 0, 0, 0.4)', color: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', fontWeight: 'bold' }}>
                  <span>❤️ {post.likes || 0}</span>
                  {isVideo && <span>👁️ {post.views || 0}</span>}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

// ==========================================
// 6. MESSAGES COMPONENT
// ==========================================
const Messages = () => {
  const [users] = useState([
    { id: 1, username: 'Rahul', avatar: '👤', online: true },
    { id: 2, username: 'Amit', avatar: '📹', online: true }
  ]);
  const [activeChat, setActiveChat] = useState(null);
  const [typedMessage, setTypedMessage] = useState('');
  const [chatHistories, setChatHistories] = useState({ 1: [], 2: [] });

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeChat) return;
    setChatHistories({ ...chatHistories, [activeChat.id]: [...(chatHistories[activeChat.id] || []), { sender: 'Sangam_Maurya', text: typedMessage }] });
    setTypedMessage('');
  };

  return (
    <div style={{ display: 'flex', maxWidth: '900px', margin: '30px auto', height: '70vh', border: '1px solid #ddd', borderRadius: '12px', overflow: 'hidden', background: '#fff', fontFamily: 'sans-serif' }}>
      <div style={{ width: '30%', borderRight: '1px solid #eee', background: '#f9f9f9' }}>
        <div style={{ padding: '20px', fontWeight: 'bold' }}>Chats</div>
        {users.map(u => (
          <div key={u.id} onClick={() => setActiveChat(u)} style={{ padding: '15px 20px', cursor: 'pointer', background: activeChat?.id === u.id ? '#e6f7ff' : 'transparent' }}>@{u.username}</div>
        ))}
      </div>
      <div style={{ width: '70%', display: 'flex', flexDirection: 'column' }}>
        {activeChat ? (
          <>
            <div style={{ padding: '15px', borderBottom: '1px solid #eee' }}><strong>@{activeChat.username}</strong></div>
            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {(chatHistories[activeChat.id] || []).map((m, i) => (
                <div key={i} style={{ alignSelf: m.sender === 'Sangam_Maurya' ? 'flex-end' : 'flex-start', background: m.sender === 'Sangam_Maurya' ? '#007bff' : '#eee', color: m.sender === 'Sangam_Maurya' ? '#fff' : '#333', padding: '10px', borderRadius: '8px' }}>{m.text}</div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} style={{ padding: '15px', display: 'flex', gap: '10px' }}>
              <input type="text" value={typedMessage} onChange={(e) => setTypedMessage(e.target.value)} placeholder="Type a message..." style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
              <button type="submit" style={{ padding: '10px 20px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px' }}>Send</button>
            </form>
          </>
        ) : <div style={{ margin: 'auto', color: '#999' }}>Select a chat to start</div>}
      </div>
    </div>
  );
};

// ==========================================
// 7. CREATE POST COMPONENT
// ==========================================
const CreatePost = () => {
  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px', background: '#fff', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h2>📸 Create New Post</h2>
      <p style={{ color: '#666' }}>यहाँ से आप अपनी नई पोस्ट अपलोड कर सकते हैं।</p>
      <input type="text" placeholder="Enter Image/Video URL..." style={{ width: '90%', padding: '10px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ccc' }} />
      <textarea placeholder="Write a caption..." style={{ width: '90%', padding: '10px', height: '80px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ccc' }}></textarea>
      <button style={{ background: '#007bff', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Share Post</button>
    </div>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================
function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/api/posts/all')
      .then(res => {
        const initialPosts = res.data.map(p => ({
          ...p,
          likes: p.likes || 0,
          views: p.views || 0,
          hasWatched: false,
          songName: p.songName || "Original Audio",
          commentsList: p.commentsList || []
        }));
        setPosts(initialPosts);
      })
      .catch(err => console.log(err));
  }, []);

  const updatePostStats = (id, likes, views, hasWatched) => {
    setPosts(prev => prev.map(p => p._id === id ? { ...p, likes, views, hasWatched } : p));
  };

  const handleAddComment = (postId, username, text) => {
    setPosts(prev => prev.map(p => p._id === postId ? { ...p, commentsList: [...(p.commentsList || []), { username, text }] } : p));
  };

  const addNotification = (type, text) => {
    setNotifications(prev => [{ id: Date.now(), type, text }, ...prev]);
  };

  return (
    <Router>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} notifications={notifications} clearNotifications={() => setNotifications([])} /> 
      <Routes>
        <Route path="/" element={<Home searchQuery={searchQuery} posts={posts} addNotification={addNotification} updatePostStats={updatePostStats} onAddComment={handleAddComment} />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/profile" element={<Profile posts={posts} />} />
        <Route path="/messages" element={<Messages />} />
      </Routes>
    </Router>
  );
}

export default App;