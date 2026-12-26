// All text, links, skills and projects for the site live here.
// Anything in [square brackets] is a placeholder to replace.
// Fields marked "not shown yet" are ready for when the sections are designed.

// The opening screen, shown once per browser tab
export const loader = {
  name: 'Zain Mehmood', // read aloud by screen readers; the logo is shown
  role: 'Software engineer',
}

export const navbar = {
  name: 'Zain',
  logoLabel: 'Zain Mehmood, back to top', // read aloud by screen readers
  links: [
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
  // The button on the right. Once the résumé has a file it is shown instead:
  // put the PDF in /public and set its href to '/resume.pdf'.
  cta: { label: 'Let’s talk', href: '#contact' },
  resume: { label: 'Résumé', href: '' },
  menuOpenLabel: 'Menu',
  menuCloseLabel: 'Close',
}

export const hero = {
  greeting: 'Hi, I’m Zain',
  // Typed one after another under the greeting
  roles: ['Backend developer', 'Full stack developer', 'ML developer'],
  intro: 'I build full-stack web apps and train the deep learning models that power them.',
  actions: [
    { label: 'See my work', href: '#work', variant: 'solid', arrow: true },
    { label: 'Contact me', href: '#contact', variant: 'outline' },
  ],
  // The third button. It opens navbar.resume.href, and is only published once that is set.
  resume: { label: 'View résumé', variant: 'outline', icon: 'file' },
  characterAlt:
    'Anime portrait of a dark-haired character with light stubble, in a dark hoodie',
}

export const process = {
  heading: 'How I develop',
  outcomeLabel: 'You get:',
  steps: [
    {
      title: 'Understand',
      text: 'I start with the problem: who it is for, what it has to do, and what could get in the way.',
      outcome: 'A clear scope and a list of priorities.',
    },
    {
      title: 'Plan',
      text: 'I map out the data, the API and the main screens before writing the real code.',
      outcome: 'A structure you can question early.',
    },
    {
      title: 'Build',
      text: 'I develop in small working pieces, testing each one before moving to the next.',
      outcome: 'Progress you can open and try.',
    },
    {
      title: 'Launch and refine',
      text: 'I deploy it, check that it behaves in real use, and fix what only shows up there.',
      outcome: 'A live product and a clean handover.',
    },
  ],
}

export const work = {
  heading: 'Selected Work',
  typeLabel: 'Type:',
  liveLabel: 'Live site',
  githubLabel: 'GitHub',
  // A project stays hidden while its title is a [placeholder]. `result`, `type`, `tech`,
  // `live` and `github` are only shown once they are set. For `image`, put a 16:10
  // screenshot in /public/work and write its path, e.g. '/work/shop.webp'.
  projects: [
    {
      id: 'vesper',
      title: 'VESPER',
      description:
        'A full-stack restaurant app where guests can browse the menu, book a table and order online.',
      type: 'Demo project',
      tech: ['React', 'Django REST Framework', 'PostgreSQL', 'Cloudinary'],
      live: 'https://vesper-amber.vercel.app',
      github: 'https://github.com/zain01-coder/Vesper',
      image: '/work/vesper.webp',
    },
    {
      id: 'store',
      title: 'E-commerce Store',
      description:
        'A full online store with email verification, a cart, Stripe checkout, wishlists and product reviews.',
      type: 'Personal project',
      tech: ['React', 'Django REST Framework', 'PostgreSQL', 'Stripe', 'Docker'],
      live: 'https://mystore-drf-react.vercel.app/',
      liveNote: 'Payments are in test mode. Use card 4242 4242 4242 4242.', // shown with the live link
      github: 'https://github.com/zain01-coder/mystore-drf-react',
      image: '/work/store.webp',
    },
    {
      id: 'room-type',
      title: 'NYC Room Type Predictor',
      description:
        'Enter a New York Airbnb listing’s details and the model predicts if it’s an entire home, a private room or a shared room.',
      result: '85.6% accuracy, 0.74 macro F1 on test data', // shown under the description
      type: 'Personal project',
      tech: ['Python', 'scikit-learn', 'FastAPI', 'JavaScript'],
      live: 'https://nyc-airbnb-roomtype-predictor-1-w1wf.onrender.com',
      github: 'https://github.com/zain01-coder/NYC-Airbnb-RoomType-Predictor',
      image: '/work/room-type.webp',
    },
    {
      id: 'mental-health',
      title: 'Student Mental Health Analyzer',
      description:
        'A model that estimates a student’s wellbeing score from sleep, stress, study and screen time habits.',
      result: 'R² improved from 0.74 to 0.88 over a linear model',
      type: 'Personal project',
      tech: ['Python', 'scikit-learn', 'FastAPI', 'JavaScript'],
      live: 'https://student-mental-health-analyzer-1.onrender.com',
      liveNote: 'Learning project, not a medical tool. The first result may take up to a minute.',
      github: 'https://github.com/zain01-coder/Student-Mental-Health-Analyzer',
      image: '/work/mental-health.webp',
    },
  ],
}

export const about = {
  heading: 'I learn by building real things.',
  lead: 'I’m a computer science student in Lahore, graduating in July 2027.',
  bio: [
    'I’ve built an online store with login, email verification and Stripe payments, a restaurant system, and a stock prediction app that runs on a deep learning model. I worked on every part: the database, the API and the screen.',
    'I like the point where a model leaves the notebook and becomes something people can use. That’s where most of my time goes now, and I’m moving into generative AI next.',
    'I’m looking for a software engineering internship, remote or in Lahore.',
  ],
  skillsHeading: 'My skillset',
  // Logos are in /public/skills, from Devicon (MIT) and Simple Icons (CC0)
  skills: [
    { name: 'Python', logo: 'python' },
    { name: 'Django', logo: 'django' },
    { name: 'Django REST', logo: 'djangorest' },
    { name: 'FastAPI', logo: 'fastapi' },
    { name: 'PostgreSQL', logo: 'postgresql' },
    { name: 'Neon', logo: 'neon' },
    { name: 'HTML', logo: 'html5' },
    { name: 'CSS', logo: 'css3' },
    { name: 'JavaScript', logo: 'javascript' },
    { name: 'React', logo: 'react' },
    { name: 'Node.js', logo: 'nodejs' },
    { name: 'Tailwind CSS', logo: 'tailwindcss' },
    { name: 'Bootstrap', logo: 'bootstrap' },
    { name: 'Pandas', logo: 'pandas' },
    { name: 'Matplotlib', logo: 'matplotlib' },
    { name: 'Seaborn', logo: 'seaborn' },
  ],
}

export const contact = {
  heading: 'Let’s build something meaningful.',
  message: 'Have an idea, a project, or just a question? Send me a message.',
  signature: 'Zain Mehmood, software engineer',
  // The free access key from web3forms.com, which knows where to send messages.
  // It is safe to publish. The form is only published once this is set.
  formKey: 'a2a910d5-1c76-488c-add3-15159ae24f94',
  // Left empty on purpose, to keep the address private. Anything written here is
  // public: it is shown in the contact section and the footer.
  email: '',
  copy: 'Copy address',
  copied: 'Copied',
  copyFailed: 'Could not copy, please select it',
  form: {
    title: 'Tell me about your idea.',
    intro: 'A few lines are enough to start.',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email',
    message: 'Message',
    // Examples shown inside the empty fields
    firstNameHint: 'Jane',
    lastNameHint: 'Smith',
    emailHint: 'you@example.com',
    messageHint: 'What do you want to make, and when do you need it?',
    submit: 'Send message',
    sending: 'Sending…',
    sent: 'Thank you, your message is sent. I’ll reply by email.',
    failed: 'That did not send. Your message is still here, please try again.',
    failedWrite: 'You can also write to', // followed by the email, if it is public
    // Used instead if there is an email but no formKey
    appSubmit: 'Write the email',
    appNote: 'Opens in your email app',
    appSent: 'Your email app should be open now. If not, write to',
    errors: {
      firstName: 'Please add your name.',
      email: 'Please add a valid email address.',
      message: 'Please write a short message.',
    },
  },
  // Round icons here and in the hero, only published once they have an href.
  // Icons are drawn in components/ui/Icon.jsx.
  links: [
    { label: 'GitHub', icon: 'github', href: 'https://github.com/zain01-coder' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/zain-mehmood-161713224/' },
    { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/zainmehmood_01/' },
  ],
}

// The page links are the navbar's, and the email and profiles are the contact
// section's: each is only published once it is set there.
export const footer = {
  tagline: 'I build full-stack web apps and train the deep learning models that power them.',
  pages: 'Pages',
  contact: 'Contact',
  copyright: 'Zain Mehmood. All rights reserved.', // the year before it updates itself
  top: 'Back to top',
}
