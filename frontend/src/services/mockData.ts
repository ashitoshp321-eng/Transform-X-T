// Persistent Client-Side Simulation Database for TRANSFORM X

export interface UserProfile {
  uid: string;
  email: string;
  role: 'client' | 'trainer' | 'mentor' | 'nutritionist' | 'admin' | 'super_admin';
  displayName: string;
  photoURL: string;
  phoneNumber?: string;
  bio?: string;
  subscriptionTier: 'free' | 'pro' | 'elite' | 'transformation';
}

export interface ClientProfile extends UserProfile {
  age: number;
  gender: string;
  height: number;
  weight: number;
  goal: string;
  fitnessLevel: string;
  activityLevel: string;
  bmi: number;
  bmr: number;
  dailyCalorieGoal: number;
  proteinTargetGrams: number;
  assignedTrainerId: string | null;
  assignedMentorId: string | null;
  xp: number;
  level: number;
  streak: number;
  badges: string[];
  weightHistory: { date: string; weight: number }[];
  waterHistory: { date: string; intakeMl: number }[];
  sleepHistory: { date: string; hours: number }[];
  caloriesConsumedToday: number;
}

export interface WorkoutPlan {
  workoutId: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  durationMinutes: number;
  exercises: { name: string; sets: number; reps: string; notes: string }[];
}

export interface DietPlan {
  planId: string;
  dietType: string;
  dailyCalories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
  meals: { time: string; label: string; items: string; calories: number }[];
}

export interface LiveSession {
  sessionId: string;
  title: string;
  trainerName: string;
  category: string;
  startTime: string;
  durationMinutes: number;
  jitsiRoomName: string;
  status: 'scheduled' | 'live' | 'completed';
}

export interface Message {
  messageId: string;
  senderId: string;
  text: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'voice';
  createdAt: string;
}

export interface Conversation {
  conversationId: string;
  participantName: string;
  participantAvatar: string;
  participantRole: string;
  messages: Message[];
  lastMessageText: string;
  lastMessageTime: string;
}

export interface CommunityPost {
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  imageUrl?: string;
  likesCount: number;
  commentsCount: number;
  likedByCurrentUser?: boolean;
  comments: { commentId: string; authorName: string; text: string; createdAt: string }[];
  createdAt: string;
}

export interface GlobalChallenge {
  challengeId: string;
  title: string;
  description: string;
  xpReward: number;
  participantCount: number;
  daysRemaining: number;
  isJoined?: boolean;
}

// Initial Static Base Data
const DEFAULT_WORKOUT_PLANS: WorkoutPlan[] = [
  {
    workoutId: "work_1",
    title: "AI Power Shred (Fat Loss)",
    description: "High intensity resistance interval training designed to accelerate lipid oxidation.",
    category: "fat_loss",
    difficulty: "intermediate",
    durationMinutes: 45,
    exercises: [
      { name: "Goblet Squats", sets: 4, reps: "15 reps", notes: "Keep core upright and squeeze glutes." },
      { name: "Dumbbell Bench Press", sets: 4, reps: "12 reps", notes: "Control the eccentric phase." },
      { name: "Romanian Deadlifts", sets: 3, reps: "12 reps", notes: "Focus on hamstring and hip hinge." },
      { name: "Dumbbell Shoulder Press", sets: 3, reps: "10 reps", notes: "Keep spine neutral." },
      { name: "Burpees", sets: 3, reps: "45 seconds", notes: "Max effort intensity." }
    ]
  },
  {
    workoutId: "work_2",
    title: "Mass Builder A (Muscle Gain)",
    description: "Progressive overload focused hypertrophy program targeting major compound movements.",
    category: "muscle_gain",
    difficulty: "intermediate",
    durationMinutes: 50,
    exercises: [
      { name: "Barbell Squats", sets: 4, reps: "8-10 reps", notes: "Focus on full range of motion." },
      { name: "Weighted Push-Ups", sets: 4, reps: "12 reps", notes: "Keep elbows tucked at 45 degrees." },
      { name: "Pull-Ups", sets: 3, reps: "Max reps", notes: "Squeeze lats at peak contraction." },
      { name: "Barbell Curl to Press", sets: 3, reps: "10 reps", notes: "Do not swing body." }
    ]
  },
  {
    workoutId: "work_3",
    title: "Home Calisthenics Routine",
    description: "No equipment bodyweight training targeting stability and lean conditioning.",
    category: "home_workout",
    difficulty: "beginner",
    durationMinutes: 30,
    exercises: [
      { name: "Standard Bodyweight Squats", sets: 4, reps: "20 reps", notes: "Ensure feet stay flat." },
      { name: "Incline Push-ups", sets: 3, reps: "12 reps", notes: "Use stairs or a couch." },
      { name: "Lunges", sets: 3, reps: "15 per leg", notes: "Step back slowly." },
      { name: "Core Bicycle Crunches", sets: 3, reps: "45 seconds", notes: "Twist trunk fully." }
    ]
  },
  {
    workoutId: "work_4",
    title: "Vinyasa Flow (Yoga & Mobility)",
    description: "Align breathing rhythm with active stretching to expand flexibility.",
    category: "yoga",
    difficulty: "all_levels",
    durationMinutes: 35,
    exercises: [
      { name: "Downward Facing Dog", sets: 1, reps: "2 minutes", notes: "Pedal out calves." },
      { name: "Warrior II Pose", sets: 3, reps: "5 breaths each", notes: "Keep hips squared." },
      { name: "Cobra Stretch", sets: 2, reps: "1 minute", notes: "Relax shoulders away from ears." },
      { name: "Child's Pose", sets: 1, reps: "3 minutes", notes: "Focus on deep belly breathing." }
    ]
  }
];

const DEFAULT_DIET_PLANS: DietPlan[] = [
  {
    planId: "diet_1",
    dietType: "veg",
    dailyCalories: 1800,
    proteinGrams: 120,
    carbsGrams: 200,
    fatsGrams: 50,
    meals: [
      { time: "08:00 AM", label: "Breakfast", items: "Sprouted Moong Dal chilla (2) with paneer stuffing + green tea.", calories: 350 },
      { time: "11:30 AM", label: "Mid-Day Snack", items: "Roasted chana (handful) + Whey protein shake with water.", calories: 200 },
      { time: "01:30 PM", label: "Lunch", items: "Brown rice (1 cup), Paneer bhurji (150g), Sautéed broccoli and carrot.", calories: 550 },
      { time: "05:30 PM", label: "Evening Snack", items: "Boiled edamame or Cucumber slices with hummus.", calories: 150 },
      { time: "08:30 PM", label: "Dinner", items: "Soya chunks curry, Stir-fried mushrooms, Quinoa (1 cup).", calories: 550 }
    ]
  },
  {
    planId: "diet_2",
    dietType: "non_veg",
    dailyCalories: 2100,
    proteinGrams: 160,
    carbsGrams: 220,
    fatsGrams: 60,
    meals: [
      { time: "08:00 AM", label: "Breakfast", items: "Oatmeal cooked in skimmed milk, topped with sliced banana + 3 boiled egg whites.", calories: 400 },
      { time: "11:30 AM", label: "Mid-Day Snack", items: "Greek yogurt (150g) with raw walnuts.", calories: 220 },
      { time: "01:30 PM", label: "Lunch", items: "Grilled chicken breast (200g), Mashed sweet potato (150g), Large mixed leafy salad.", calories: 650 },
      { time: "05:30 PM", label: "Evening Snack", items: "Tuna wrap on whole-wheat tortilla.", calories: 250 },
      { time: "08:30 PM", label: "Dinner", items: "Baked Salmon fillet (150g), Steamed asparagus, Quinoa with olive oil drizzle.", calories: 580 }
    ]
  }
];

const DEFAULT_LIVE_SESSIONS: LiveSession[] = [
  {
    sessionId: "live_1",
    title: "Sunrise Fat Burning Bootcamp",
    trainerName: "Coach Rohan (Pro Trainer)",
    category: "fat_loss",
    startTime: "Today, 06:30 PM",
    durationMinutes: 45,
    jitsiRoomName: "TransformX_SunriseBootcamp_Demo",
    status: "live"
  },
  {
    sessionId: "live_2",
    title: "Advanced Hypertrophy & Deadlift Clinic",
    trainerName: "Coach Vikram (Elite Coach)",
    category: "strength",
    startTime: "Tomorrow, 10:00 AM",
    durationMinutes: 60,
    jitsiRoomName: "TransformX_DeadliftClinic_Demo",
    status: "scheduled"
  },
  {
    sessionId: "live_3",
    title: "Post-Work Mobility Flow & Yoga",
    trainerName: "Nutritionist & Yoga Guide Anjali",
    category: "yoga",
    startTime: "Tomorrow, 07:30 PM",
    durationMinutes: 40,
    jitsiRoomName: "TransformX_MobilityYoga_Demo",
    status: "scheduled"
  }
];

const DEFAULT_CONVERSATIONS: Conversation[] = [
  {
    conversationId: "conv_1",
    participantName: "Coach Vikram (Trainer)",
    participantAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=vikram",
    participantRole: "Trainer",
    lastMessageText: "Make sure you push for 10 reps on your heavy squat set today!",
    lastMessageTime: "12:10 PM",
    messages: [
      { messageId: "m_1", senderId: "conv_1", text: "Hey! Welcome to Transform X. Let's build your routine.", createdAt: "Yesterday" },
      { messageId: "m_2", senderId: "client", text: "Thanks Coach! My main focus is building leg size and fixing back posture.", createdAt: "Yesterday" },
      { messageId: "m_3", senderId: "conv_1", text: "Make sure you push for 10 reps on your heavy squat set today!", createdAt: "12:10 PM" }
    ]
  },
  {
    conversationId: "conv_2",
    participantName: "Mentor Sandeep (Elite Mentor)",
    participantAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=sandeep",
    participantRole: "Mentor",
    lastMessageText: "Checked your weight updates. The rate of loss is solid. Keep consistency up!",
    lastMessageTime: "Yesterday",
    messages: [
      { messageId: "m_4", senderId: "conv_2", text: "Hi, I will be reviews and tracking coordinator. Upload your progress check photos here.", createdAt: "2 days ago" },
      { messageId: "m_5", senderId: "client", text: "Hi Sandeep, will upload the weekly update sheet tonight.", createdAt: "Yesterday" },
      { messageId: "m_6", senderId: "conv_2", text: "Checked your weight updates. The rate of loss is solid. Keep consistency up!", createdAt: "Yesterday" }
    ]
  }
];

const DEFAULT_COMMUNITY_POSTS: CommunityPost[] = [
  {
    postId: "post_1",
    authorId: "user_p1",
    authorName: "Abhishek Sharma",
    authorAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=abhishek",
    content: "Just smashed my weight goal for month 2! Down from 88kg to 81kg. The AI workout plans and mentor reviews made all the difference. Keep pushing guys! 💪🔥",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=60",
    likesCount: 24,
    commentsCount: 2,
    likedByCurrentUser: false,
    comments: [
      { commentId: "c_1", authorName: "Karan Johar", text: "Incredible transformation man! Absolute inspiration.", createdAt: "2 hours ago" },
      { commentId: "c_2", authorName: "Coach Rohan", text: "Phenomenal work Abhishek! The dedication is showing.", createdAt: "1 hour ago" }
    ],
    createdAt: "3 hours ago"
  },
  {
    postId: "post_2",
    authorId: "user_p2",
    authorName: "Meera Nair",
    authorAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=meera",
    content: "Early morning yoga flow done. Mobility is improving day by day. Consistency is the secret sauce. 🧘‍♀️✨",
    likesCount: 15,
    commentsCount: 1,
    likedByCurrentUser: true,
    comments: [
      { commentId: "c_3", authorName: "Sandeep", text: "Consistency always pays off!", createdAt: "4 hours ago" }
    ],
    createdAt: "5 hours ago"
  }
];

const DEFAULT_CHALLENGES: GlobalChallenge[] = [
  {
    challengeId: "chal_1",
    title: "30-Day Shred Challenge",
    description: "Complete 4 fat-burning workouts per week and log meals to stay compliant. 500 XP reward.",
    xpReward: 500,
    participantCount: 1420,
    daysRemaining: 12,
    isJoined: true
  },
  {
    challengeId: "chal_2",
    title: "100k Total Steps Week",
    description: "Accumulate 100,000 steps globally inside the group trackers. 300 XP reward.",
    xpReward: 300,
    participantCount: 890,
    daysRemaining: 4,
    isJoined: false
  },
  {
    challengeId: "chal_3",
    title: "Zero Junk Diet Streak",
    description: "Stay fully compliant to clean eating goals for 7 consecutive days. 200 XP reward.",
    xpReward: 200,
    participantCount: 650,
    daysRemaining: 6,
    isJoined: false
  }
];

// Load functions with local Storage persistence support
export function loadClientProfile(): ClientProfile {
  const data = localStorage.getItem("tx_client_profile");
  if (data) {
    return JSON.parse(data);
  }
  
  // Default Seed client
  const defaultClient: ClientProfile = {
    uid: "client_demo_1",
    email: "client@transformx.com",
    role: "client",
    displayName: "Anuj Kashyap",
    photoURL: "https://api.dicebear.com/7.x/adventurer/svg?seed=anuj",
    bio: "Focusing on building lean strength and fat loss.",
    subscriptionTier: "transformation",
    age: 26,
    gender: "male",
    height: 178,
    weight: 82.5,
    goal: "fat_loss",
    fitnessLevel: "intermediate",
    activityLevel: "moderately_active",
    bmi: 26.0,
    bmr: 1780,
    dailyCalorieGoal: 1950,
    proteinTargetGrams: 160,
    assignedTrainerId: "conv_1",
    assignedMentorId: "conv_2",
    xp: 640,
    level: 3,
    streak: 5,
    badges: ["First Workout", "5-Day Streak", "Macro Matcher"],
    weightHistory: [
      { date: "May 01", weight: 86.2 },
      { date: "May 10", weight: 85.0 },
      { date: "May 20", weight: 84.1 },
      { date: "May 30", weight: 83.4 },
      { date: "Jun 10", weight: 82.5 }
    ],
    waterHistory: [
      { date: "Jun 10", intakeMl: 2500 },
      { date: "Jun 11", intakeMl: 3000 },
      { date: "Jun 12", intakeMl: 2800 },
      { date: "Jun 13", intakeMl: 3200 },
      { date: "Jun 14", intakeMl: 2000 }
    ],
    sleepHistory: [
      { date: "Jun 10", hours: 7 },
      { date: "Jun 11", hours: 6.5 },
      { date: "Jun 12", hours: 8 },
      { date: "Jun 13", hours: 7.5 },
      { date: "Jun 14", hours: 7 }
    ],
    caloriesConsumedToday: 1250
  };
  
  localStorage.setItem("tx_client_profile", JSON.stringify(defaultClient));
  return defaultClient;
}

export function saveClientProfile(profile: ClientProfile) {
  localStorage.setItem("tx_client_profile", JSON.stringify(profile));
}

export function loadWorkoutPlans(): WorkoutPlan[] {
  const data = localStorage.getItem("tx_workout_plans");
  if (data) return JSON.parse(data);
  localStorage.setItem("tx_workout_plans", JSON.stringify(DEFAULT_WORKOUT_PLANS));
  return DEFAULT_WORKOUT_PLANS;
}

export function saveWorkoutPlans(plans: WorkoutPlan[]) {
  localStorage.setItem("tx_workout_plans", JSON.stringify(plans));
}

export function loadDietPlans(): DietPlan[] {
  const data = localStorage.getItem("tx_diet_plans");
  if (data) return JSON.parse(data);
  localStorage.setItem("tx_diet_plans", JSON.stringify(DEFAULT_DIET_PLANS));
  return DEFAULT_DIET_PLANS;
}

export function saveDietPlans(plans: DietPlan[]) {
  localStorage.setItem("tx_diet_plans", JSON.stringify(plans));
}

export function loadLiveSessions(): LiveSession[] {
  const data = localStorage.getItem("tx_live_sessions");
  if (data) return JSON.parse(data);
  localStorage.setItem("tx_live_sessions", JSON.stringify(DEFAULT_LIVE_SESSIONS));
  return DEFAULT_LIVE_SESSIONS;
}

export function saveLiveSessions(sessions: LiveSession[]) {
  localStorage.setItem("tx_live_sessions", JSON.stringify(sessions));
}

export function loadConversations(): Conversation[] {
  const data = localStorage.getItem("tx_conversations");
  if (data) return JSON.parse(data);
  localStorage.setItem("tx_conversations", JSON.stringify(DEFAULT_CONVERSATIONS));
  return DEFAULT_CONVERSATIONS;
}

export function saveConversations(convs: Conversation[]) {
  localStorage.setItem("tx_conversations", JSON.stringify(convs));
}

export function loadCommunityPosts(): CommunityPost[] {
  const data = localStorage.getItem("tx_community_posts");
  if (data) return JSON.parse(data);
  localStorage.setItem("tx_community_posts", JSON.stringify(DEFAULT_COMMUNITY_POSTS));
  return DEFAULT_COMMUNITY_POSTS;
}

export function saveCommunityPosts(posts: CommunityPost[]) {
  localStorage.setItem("tx_community_posts", JSON.stringify(posts));
}

export function loadChallenges(): GlobalChallenge[] {
  const data = localStorage.getItem("tx_challenges");
  if (data) return JSON.parse(data);
  localStorage.setItem("tx_challenges", JSON.stringify(DEFAULT_CHALLENGES));
  return DEFAULT_CHALLENGES;
}

export function saveChallenges(challenges: GlobalChallenge[]) {
  localStorage.setItem("tx_challenges", JSON.stringify(challenges));
}

// Global Active User Session helper (for auth pages)
export function getActiveUserRole(): string {
  const activeUser = localStorage.getItem("tx_active_user_role");
  return activeUser || "client";
}

export function setActiveUserRole(role: string) {
  localStorage.setItem("tx_active_user_role", role);
}
