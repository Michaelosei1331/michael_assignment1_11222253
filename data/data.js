// data.js
// All the content for the screen lives here. Keeping data separate from
// the UI components is a good habit: it means you can add, remove, or
// edit a card just by editing this list, without touching any layout code.
//
// icon names come from @expo/vector-icons (we're using the "Ionicons" set).
// Browse more icon names at https://icons.expo.fyi

export const categories = [
  { id: "1", title: "Exercise", taskCount: 4, icon: "barbell-outline" },
  { id: "2", title: "Study", taskCount: 6, icon: "book-outline" },
  // --- 5 new categories added for the assignment ---
  { id: "3", title: "Reading", taskCount: 3, icon: "library-outline" },
  { id: "4", title: "Coding", taskCount: 5, icon: "code-slash-outline" },
  { id: "5", title: "Meditation", taskCount: 2, icon: "leaf-outline" },
  { id: "6", title: "Cooking", taskCount: 3, icon: "restaurant-outline" },
  { id: "7", title: "Music", taskCount: 2, icon: "musical-notes-outline" },
];

export const tasks = [
  {
    id: "1",
    title: "Mobile App Development",
    category: "Coding",
    progress: 0.75,
    time: "10:00 AM",
    icon: "phone-portrait-outline",
  },
  {
    id: "2",
    title: "Web Development",
    category: "Coding",
    progress: 0.4,
    time: "1:00 PM",
    icon: "laptop-outline",
  },
  {
    id: "3",
    title: "Push Ups",
    category: "Exercise",
    progress: 0.6,
    time: "6:00 AM",
    icon: "barbell-outline",
  },
  // --- 5 new ongoing tasks added for the assignment ---
  {
    id: "4",
    title: "Read React Native Docs",
    category: "Reading",
    progress: 0.3,
    time: "3:00 PM",
    icon: "book-outline",
  },
  {
    id: "5",
    title: "UI/UX Design Practice",
    category: "Study",
    progress: 0.5,
    time: "4:30 PM",
    icon: "color-palette-outline",
  },
  {
    id: "6",
    title: "Evening Yoga Session",
    category: "Meditation",
    progress: 0.2,
    time: "7:00 PM",
    icon: "leaf-outline",
  },
  {
    id: "7",
    title: "Plan Weekly Groceries",
    category: "Cooking",
    progress: 0.9,
    time: "5:00 PM",
    icon: "cart-outline",
  },
  {
    id: "8",
    title: "Guitar Practice",
    category: "Music",
    progress: 0.65,
    time: "8:00 PM",
    icon: "musical-notes-outline",
  },
];
