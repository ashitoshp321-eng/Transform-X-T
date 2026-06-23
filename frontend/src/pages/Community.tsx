import React, { useState, useEffect } from 'react';
import { 
  Users, MessageSquare, ThumbsUp, Send, Trophy, Star, 
  Sparkles, CheckCircle2, Award, Plus, Image, PlusCircle 
} from 'lucide-react';
import { 
  loadCommunityPosts, saveCommunityPosts, loadChallenges, 
  saveChallenges, loadClientProfile, saveClientProfile, CommunityPost, GlobalChallenge 
} from '../services/mockData';

export default function Community() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [challenges, setChallenges] = useState<GlobalChallenge[]>([]);
  const [clientProfile, setClientProfile] = useState<any>(null);

  // New post form state
  const [postText, setPostText] = useState('');
  const [postImage, setPostImage] = useState('');
  
  // Comment input state map
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  // Leaderboard mock
  const leaderboard = [
    { rank: 1, name: "Karan Johar", level: 12, xp: 6200, avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=karan" },
    { rank: 2, name: "Meera Nair", level: 9, xp: 4700, avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=meera" },
    { rank: 3, name: "Rahul Deshmukh", level: 7, xp: 3500, avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=rahul" },
    { rank: 4, name: "Anuj Kashyap (You)", level: 3, xp: 640, avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=anuj" },
    { rank: 5, name: "Abhishek Sharma", level: 3, xp: 580, avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=abhishek" }
  ];

  useEffect(() => {
    setPosts(loadCommunityPosts());
    setChallenges(loadChallenges());
    setClientProfile(loadClientProfile());
  }, []);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText) return;

    const newPost: CommunityPost = {
      postId: `post_${Date.now()}`,
      authorId: clientProfile.uid,
      authorName: clientProfile.displayName,
      authorAvatar: clientProfile.photoURL,
      content: postText,
      imageUrl: postImage || undefined,
      likesCount: 0,
      commentsCount: 0,
      comments: [],
      createdAt: "Just now"
    };

    const updated = [newPost, ...posts];
    saveCommunityPosts(updated);
    setPosts(updated);
    
    // Reward 30 XP for posting to community
    const updatedProf = { ...clientProfile };
    updatedProf.xp += 30;
    
    // Level up check
    const xpNeeded = updatedProf.level * 500;
    if (updatedProf.xp >= xpNeeded) {
      updatedProf.xp -= xpNeeded;
      updatedProf.level += 1;
    }
    
    saveClientProfile(updatedProf);
    setClientProfile(updatedProf);

    setPostText('');
    setPostImage('');
    alert("Post shared with the community feed! +30 XP gained.");
  };

  const handleLikePost = (postId: string) => {
    const updated = posts.map(post => {
      if (post.postId === postId) {
        const liked = !post.likedByCurrentUser;
        return {
          ...post,
          likesCount: liked ? post.likesCount + 1 : post.likesCount - 1,
          likedByCurrentUser: liked
        };
      }
      return post;
    });

    saveCommunityPosts(updated);
    setPosts(updated);
  };

  const handleCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = commentInputs[postId];
    if (!text) return;

    const updated = posts.map(post => {
      if (post.postId === postId) {
        const newComment = {
          commentId: `c_${Date.now()}`,
          authorName: clientProfile.displayName,
          text: text,
          createdAt: "Just now"
        };
        return {
          ...post,
          commentsCount: post.commentsCount + 1,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    });

    saveCommunityPosts(updated);
    setPosts(updated);
    
    // Reset comment input for this specific post
    setCommentInputs(prev => ({
      ...prev,
      [postId]: ''
    }));
  };

  const handleJoinChallenge = (challengeId: string) => {
    const updated = challenges.map(ch => {
      if (ch.challengeId === challengeId) {
        const joined = !ch.isJoined;
        if (joined) {
          // Add 50 XP instantly for joining
          const prof = { ...clientProfile };
          prof.xp += 50;
          
          // Level check
          const xpNeeded = prof.level * 500;
          if (prof.xp >= xpNeeded) {
            prof.xp -= xpNeeded;
            prof.level += 1;
          }
          
          saveClientProfile(prof);
          setClientProfile(prof);
          alert(`🎉 Joined Challenge! +50 XP multiplier added to profile.`);
        }
        return {
          ...ch,
          participantCount: joined ? ch.participantCount + 1 : ch.participantCount - 1,
          isJoined: joined
        };
      }
      return ch;
    });

    saveChallenges(updated);
    setChallenges(updated);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 pt-24 pb-20">
      
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Users className="w-6 h-6 text-brand-blue" /> Community Arena
        </h2>
        <p className="text-xs text-brand-textGray">Share transformation progress, join challenges, and track global leaderboards</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Column: Post Creator & Community Feed */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Create Post Card */}
          <div className="glass p-5 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-sm text-slate-300 mb-3">Share an Update</h3>
            <form onSubmit={handleCreatePost} className="space-y-3">
              <textarea 
                placeholder="Share your daily meal compliance, lift records, or recovery tips..."
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                required
                className="w-full p-3.5 rounded-xl text-xs bg-slate-900 border border-slate-850 text-white h-20 resize-none focus:outline-none focus:border-brand-blue" 
              />
              
              <div className="flex flex-col sm:flex-row gap-3 justify-between items-center pt-2">
                <div className="relative w-full sm:w-80">
                  <Image className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Attach image URL (Optional)..." 
                    value={postImage}
                    onChange={(e) => setPostImage(e.target.value)}
                    className="w-full pl-8 p-2 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white font-mono" 
                  />
                </div>
                
                <button 
                  type="submit"
                  className="w-full sm:w-auto px-5 py-2 bg-brand-blue hover:bg-blue-650 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 shadow"
                >
                  <Send className="w-3.5 h-3.5" /> Share Post (+30 XP)
                </button>
              </div>
            </form>
          </div>

          {/* Social Posts Feed */}
          <div className="space-y-6">
            {posts.map((post) => (
              <div key={post.postId} className="glass p-6 rounded-2xl border border-slate-800 space-y-4 text-left">
                {/* Author Metadata */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={post.authorAvatar} alt={post.authorName} className="w-10 h-10 rounded-full border border-slate-800 bg-brand-gray" />
                    <div>
                      <h4 className="font-bold text-sm text-white">{post.authorName}</h4>
                      <span className="text-[10px] text-brand-textGray">{post.createdAt}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <p className="text-xs text-slate-300 leading-relaxed">{post.content}</p>
                
                {post.imageUrl && (
                  <div className="rounded-xl overflow-hidden border border-slate-850 bg-slate-900 aspect-video w-full">
                    <img src={post.imageUrl} alt="Post Attachment" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Likes / Comments Counters & Actions */}
                <div className="flex items-center gap-6 border-y border-slate-900 py-3 text-xs text-brand-textGray">
                  <button 
                    onClick={() => handleLikePost(post.postId)}
                    className={`flex items-center gap-1.5 hover:text-white transition-colors ${
                      post.likedByCurrentUser ? 'text-brand-electric font-bold' : ''
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" /> 
                    <span>{post.likesCount} Likes</span>
                  </button>
                  
                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.commentsCount} Comments</span>
                  </div>
                </div>

                {/* Existing comments */}
                {post.comments.length > 0 && (
                  <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-900">
                    {post.comments.map((comm) => (
                      <div key={comm.commentId} className="text-xs">
                        <span className="font-bold text-white block mb-0.5">{comm.authorName}</span>
                        <p className="text-slate-400">{comm.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Sub-form to comment */}
                <form 
                  onSubmit={(e) => handleCommentSubmit(post.postId, e)}
                  className="flex gap-2"
                >
                  <input 
                    type="text" 
                    placeholder="Write a comment..." 
                    value={commentInputs[post.postId] || ''}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [post.postId]: e.target.value })}
                    className="flex-1 p-2 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                  <button type="submit" className="p-2 bg-brand-blue hover:bg-blue-600 rounded-lg text-white font-bold transition-all">
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Challenges List & Gamification Leaderboard */}
        <div className="space-y-6">
          
          {/* Active Global Challenges */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-1 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-brand-electric" /> Active Challenges
            </h3>
            <p className="text-xs text-brand-textGray mb-5">Participate globally to accelerate XP gain</p>
            
            <div className="space-y-4">
              {challenges.map((ch) => (
                <div key={ch.challengeId} className="bg-brand-gray/60 border border-slate-850 p-4 rounded-xl space-y-3">
                  <div>
                    <span className="text-[10px] text-brand-electric font-bold uppercase block">⏱ {ch.daysRemaining} days remaining</span>
                    <h4 className="font-bold text-white text-sm mt-0.5">{ch.title}</h4>
                    <p className="text-[10px] text-brand-textGray mt-1 leading-relaxed">{ch.description}</p>
                  </div>
                  
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="text-slate-400">👥 {ch.participantCount} Active</span>
                    <span className="text-brand-blue">🎁 {ch.xpReward} XP</span>
                  </div>

                  <button 
                    onClick={() => handleJoinChallenge(ch.challengeId)}
                    className={`w-full py-2.5 rounded-lg text-xs font-bold transition-all ${
                      ch.isJoined 
                        ? 'bg-green-600/10 border border-green-500/25 text-green-500' 
                        : 'bg-brand-blue hover:bg-blue-650 text-white shadow'
                    }`}
                  >
                    {ch.isJoined ? 'Registered' : 'Join Challenge'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Gamification Leaderboard ranking */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-1 flex items-center gap-2">
              <Award className="w-5 h-5 text-brand-blue" /> Leaderboard Rankings
            </h3>
            <p className="text-xs text-brand-textGray mb-5">Global client standouts sorted by total XP</p>
            
            <div className="space-y-3">
              {leaderboard.map((user) => (
                <div 
                  key={user.rank}
                  className={`flex items-center justify-between p-3 rounded-xl border ${
                    user.name.includes("You") 
                      ? 'bg-brand-blue/15 border-brand-blue' 
                      : 'bg-slate-900/40 border-slate-850'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-brand-textGray w-4 text-center">#{user.rank}</span>
                    <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full bg-brand-gray shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-white block">{user.name}</span>
                      <span className="text-[9px] text-slate-500">Level {user.level} Coach Athlete</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-electric">{user.xp} XP</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
