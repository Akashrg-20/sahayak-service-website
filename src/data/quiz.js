// TODO(ACubeX): review quiz scenarios. Nothing is stored or submitted; answers stay in the browser tab.
export const quiz = {
  title: 'How easy is finding help today?',
  intro: 'Four quick scenarios. Choose what you would most likely do.',
  questions: [
    {
      prompt: 'Something at home needs fixing and you want a reliable person. What do you do first?',
      options: [
        { text: 'Ask around among friends and family', points: 1, feedback: 'Personal recommendations help, but only reach as far as your circle.' },
        { text: 'Search online and compare many pages', points: 2, feedback: 'Plenty of options, but sorting through them takes time.' },
        { text: 'Put it off until it gets worse', points: 3, feedback: 'Delay is common when the starting point is unclear.' },
      ],
    },
    {
      prompt: 'You need help soon, in an area you do not know well. What is your approach?',
      options: [
        { text: 'Look for a single trusted place to start', points: 1, feedback: 'That is exactly the kind of starting point Sahayak is designed to be.' },
        { text: 'Try several sources one by one', points: 2, feedback: 'This works, though it can be slow.' },
        { text: 'Give up and manage on your own', points: 3, feedback: 'Many people do this when help feels hard to find.' },
      ],
    },
    {
      prompt: 'How do you decide whether a source of help is trustworthy?',
      options: [
        { text: 'Clear information up front', points: 1, feedback: 'Plain, clear descriptions are a core aim for Sahayak.' },
        { text: 'Reading many opinions', points: 2, feedback: 'Useful, but can be overwhelming.' },
        { text: 'I am never quite sure', points: 3, feedback: 'You are not alone. Trust is a common worry.' },
      ],
    },
    {
      prompt: 'When you do find help, how smooth is the process?',
      options: [
        { text: 'Usually quick and simple', points: 1, feedback: 'Great. Sahayak aims to make that the norm.' },
        { text: 'It takes a few tries', points: 2, feedback: 'Repeated effort is a common frustration.' },
        { text: 'Often frustrating', points: 3, feedback: 'That frustration is what Sahayak hopes to reduce.' },
      ],
    },
  ],
  results: [
    { max: 5, title: 'You find help well', text: 'Finding help already works for you. Sahayak hopes to make it just as easy for everyone.' },
    { max: 9, title: 'It takes some effort', text: 'You get there in the end, with a few extra steps along the way. That is the effort Sahayak wants to shorten.' },
    { max: 12, title: 'Finding help is a struggle', text: 'Help is hard to reach for you right now. Sahayak is being built for moments like this.' },
  ],
};
