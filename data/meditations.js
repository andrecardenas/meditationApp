// Local catalogue of meditations shown on the Home and Detail screens.

export const CATEGORIES = ['All', 'Sleep', 'Focus', 'Stress', 'Breathing'];

export const MEDITATIONS = [
  {
    id: '1',
    title: 'Morning Breath',
    category: 'Breathing',
    duration: 5,
    emoji: '🌅',
    color: '#F6D7A7',
    about:
      'A short breathing practice to start the day with a clear, steady mind. Ideal right after waking up, before you check your phone.',
    instructions: [
      'Sit upright with your feet flat on the floor.',
      'Breathe in slowly through your nose for 4 seconds.',
      'Hold your breath gently for 4 seconds.',
      'Breathe out through your mouth for 6 seconds.',
      'Repeat for 5 minutes, noticing how your body feels.',
    ],
  },
  {
    id: '2',
    title: 'Deep Sleep Body Scan',
    category: 'Sleep',
    duration: 15,
    emoji: '🌙',
    color: '#C7CEEA',
    about:
      'A slow body scan that releases tension from head to toe and helps you drift into restful sleep.',
    instructions: [
      'Lie on your back in bed and close your eyes.',
      'Take three slow, deep breaths.',
      'Bring your attention to your forehead and let it soften.',
      'Move your attention slowly down through your shoulders, arms, chest and legs.',
      'If your mind wanders, gently return to the part of the body you were relaxing.',
    ],
  },
  {
    id: '3',
    title: 'Focus Reset',
    category: 'Focus',
    duration: 10,
    emoji: '🎯',
    color: '#B5EAD7',
    about:
      'A quick reset between tasks to clear mental clutter and return to work with full attention.',
    instructions: [
      'Close your laptop or turn your phone face down.',
      'Notice five things you can see around you.',
      'Breathe naturally and count ten breaths.',
      'Set one clear intention for your next task.',
      'Open your eyes and start with that single task.',
    ],
  },
  {
    id: '4',
    title: 'Letting Go of Stress',
    category: 'Stress',
    duration: 12,
    emoji: '🍃',
    color: '#E2F0CB',
    about:
      'A guided practice for stressful days that helps you notice tension and let it pass like leaves on a stream.',
    instructions: [
      'Find a comfortable seated position.',
      'Name the main thing that is stressing you right now.',
      'Imagine placing that thought on a leaf floating down a stream.',
      'Watch it drift away, and repeat with any new thought.',
      'Finish with three slow breaths and a gentle smile.',
    ],
  },
  {
    id: '5',
    title: 'Box Breathing',
    category: 'Breathing',
    duration: 4,
    emoji: '🟦',
    color: '#BFD7EA',
    about:
      'The 4-4-4-4 technique used by athletes and first responders to calm the nervous system in minutes.',
    instructions: [
      'Breathe in for a count of 4.',
      'Hold for a count of 4.',
      'Breathe out for a count of 4.',
      'Hold empty for a count of 4.',
      'Repeat the square for 4 minutes.',
    ],
  },
  {
    id: '6',
    title: 'Evening Wind Down',
    category: 'Sleep',
    duration: 8,
    emoji: '🕯️',
    color: '#FFDAC1',
    about:
      'A gentle reflection to close the day, let go of unfinished tasks and prepare for sleep.',
    instructions: [
      'Dim the lights and sit or lie comfortably.',
      'Recall one thing that went well today.',
      'Notice one thing you are grateful for.',
      'Breathe out any worries about tomorrow.',
      'Rest in silence for the last few minutes.',
    ],
  },
  {
    id: '7',
    title: 'Deep Work Primer',
    category: 'Focus',
    duration: 6,
    emoji: '🧠',
    color: '#D5C6E0',
    about:
      'Prepare your mind for a long, distraction-free work session with this short concentration exercise.',
    instructions: [
      'Silence notifications on your devices.',
      'Close your eyes and focus on the sensation of your breath at the nostrils.',
      'Each time attention drifts, label it "thinking" and return.',
      'Visualize yourself completing your work calmly.',
      'Begin your session immediately after.',
    ],
  },
  {
    id: '8',
    title: 'Calm in 3 Minutes',
    category: 'Stress',
    duration: 3,
    emoji: '🌊',
    color: '#A8E6CF',
    about:
      'An emergency calm-down practice for moments of anxiety, before a meeting or an exam.',
    instructions: [
      'Place one hand on your chest and one on your belly.',
      'Breathe so that only the belly hand moves.',
      'Make each exhale a little longer than the inhale.',
      'Repeat the phrase "I am safe, I am here."',
      'Continue for three minutes.',
    ],
  },
];

export const getMeditationById = (id) => MEDITATIONS.find((m) => m.id === String(id));
