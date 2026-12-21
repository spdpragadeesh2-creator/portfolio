// Keep optional links empty until you have public URLs to share.
export const portfolio = {
  name: 'Pragadeesh S',
  role: 'Aspiring AI Engineer',
  educationLine: 'Artificial Intelligence & Data Science Undergraduate',
  intro: 'I build intelligent applications using machine learning, Python, and data-driven technologies to solve real-world problems.',
  email: 'spdpragadeesh2@gmail.com',
  location: 'Salem, Tamil Nadu, India',
  photo: null,
  resume: null, // Only link a PDF you have reviewed for public distribution.
  socials: {
    github: '',
    linkedin: '',
  },

  about: [
    'I’m Pragadeesh S, a third-year B.Tech student studying Artificial Intelligence and Data Science at Kathir College of Engineering. My interests include artificial intelligence, machine learning, software development, and predictive analytics.',
    'I enjoy exploring new technologies by building practical applications, from classifying phone calls to predicting vegetable prices. My goal is to become an AI engineer and build tools that help people solve everyday problems.',
  ],
  details: [
    { label: 'Name', value: 'Pragadeesh S' },
    { label: 'Location', value: 'Salem, Tamil Nadu, India' },
    { label: 'Degree', value: 'B.Tech Artificial Intelligence & Data Science' },
    { label: 'College', value: 'Kathir College of Engineering' },
    { label: 'Current Year', value: 'Third Year' },
    { label: 'Expected Graduation', value: '2028' },
  ],

  skills: [
    {
      category: 'Programming and Web Development',
      items: ['Python', 'HTML', 'CSS', 'SQL'],
    },
    {
      category: 'Artificial Intelligence and Data Science',
      items: [
        'Machine Learning',
        'Random Forest',
        'Deep Learning Fundamentals',
        'CNN Concepts',
        'Predictive Analytics',
        'Speech Processing',
      ],
    },
    {
      category: 'Development Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Antigravity'],
    },
    {
      category: 'Database',
      items: ['MySQL'],
    },
  ],

  experience: [
    {
      title: 'Full Stack Development Intern',
      organization: 'Next Skill',
      period: 'Third semester',
      description: 'I completed a full stack development internship at Next Skill during my third semester.',
    },
  ],

  projects: [
    {
      id: 'call',
      title: 'AI Call Assistant',
      description: 'An AI assistant that sorts calls into normal, spam, or emergency categories and summarizes conversations.',
      details: [
        'I built an AI call assistant that uses speech processing to classify calls as normal, spam, or emergency. It also produces a short summary so the caller can revisit the main points of a conversation.',
      ],
      tags: ['Speech Processing', 'Classification', 'Summarization'],
      github: '',
      demo: '',
    },
    {
      id: 'mobile',
      title: 'ML-Based Mobile Advisor',
      description: 'A Random Forest model that recommends smartphones based on specifications, prices, ratings, and reviews.',
      details: [
        'I used Random Forest to build a recommendation system for people comparing smartphones. Alongside specifications and price, the model considers ratings and written reviews to account for how buyers experienced each phone.',
      ],
      tags: ['Machine Learning', 'Random Forest', 'Recommendation Systems'],
      github: '',
      demo: '',
    },
    {
      id: 'travel',
      title: 'Travel Helper Assistant',
      description: 'A chatbot that offers travel guidance and personalized recommendations.',
      details: [
        'I built a chatbot for people exploring where to travel. They can ask about a destination, get guidance for their trip, and receive personalized suggestions in the same conversation.',
      ],
      tags: ['Conversational AI', 'Personalization'],
      github: '',
      demo: '',
    },
    {
      id: 'speech',
      title: 'Speech-to-Text Converter',
      description: 'A speech recognition app that turns spoken audio into a readable transcript.',
      details: [
        'I built an application that recognizes words in spoken audio and converts them into written text. The transcript gives users a way to revisit what was said without replaying the audio.',
      ],
      tags: ['Speech Recognition', 'Transcription'],
      github: '',
      demo: '',
    },
    {
      id: 'vegetable',
      title: 'Vegetable Price Prediction',
      description: 'A price prediction app that uses seasonal, weather, and crop data to estimate vegetable prices.',
      details: [
        'I built a price prediction application that considers the season, weather conditions, and crop data together. It uses these inputs to estimate vegetable prices under different growing conditions.',
      ],
      tags: ['Predictive Analytics', 'Price Forecasting'],
      github: '',
      demo: '',
    },
  ],

  achievements: [
    { title: 'Introdex Symposium, KGiSL', award: 'Second Prize', icon: 'trophy' },
    { title: 'Smart India Hackathon', award: 'Participant', icon: 'code' },
    { title: 'OS Code National Hackathon', award: 'Participation Certificate', icon: 'terminal' },
    { title: 'KGiSL Hackathon', award: 'Participation Certificate', icon: 'laptop' },
    { title: 'Global Design Thinking Alliance Conference', award: 'Certificate', icon: 'lightbulb' },
    { title: 'Deep Learning with TensorFlow', award: 'Self-learning Certificate', icon: 'brain' },
  ],

  leadership: {
    title: 'Professional Service Chair',
    organization: 'Rotaract Club',
    description: 'I participated in community service and educational activities with the Rotaract Club.',
  },
}
