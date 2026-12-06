export const site = {
  name: 'Lucas Feng',
  role: 'Mechanical Engineering, Johns Hopkins University',
  heroGreeting: "Hi, I'm Lucas.",
  heroBio:
    "I'm a mechanical engineering student at Johns Hopkins. Right now I'm building a human-scale robotic hand in the SciPhy Lab. Before that I spent a summer designing low-cost force and tactile sensors for robots.",
  about: [
    "At SciPhy I lead the hardware for an open-source robotic hand. The goal is to give robot-learning researchers a hand with commercial-level dexterity that doesn't cost a fortune. Day to day that means testing actuators on a dynamometer, designing fingers and gearboxes in SolidWorks, and printing prototypes until they work.",
    "Last summer I was a research intern in the Neuroengineering and Biomedical Instrumentation Lab. I built a 3-axis force sensor that I later presented at an IROS 2026 workshop, designed the silicone bumps for a robotic tactile skin, and led five students through a gait-sensing insole project.",
    "I like to see a project through from start to finish, from the first CAD model to machining, testing and calibration.",
  ],
  education: {
    school: 'Johns Hopkins University, Whiting School of Engineering',
    degree: 'B.S. Mechanical Engineering, expected May 2029',
    gpa: 'GPA 3.88 / 4.0',
  },
  experience: [
    { role: 'Mechanical Engineering Researcher', org: 'Johns Hopkins SciPhy Laboratory', dates: 'Sep 2026 – present' },
    { role: 'Engineering Research Intern', org: 'Johns Hopkins Neuroengineering and Biomedical Instrumentation Laboratory', dates: 'May 2026 – Aug 2026' },
  ],
  skills: [
    { group: 'Design & analysis', items: ['SolidWorks (CAD & FEA)', 'Onshape', 'MuJoCo', 'GD&T', 'Tolerance stack-up analysis'] },
    { group: 'Fabrication & testing', items: ['CNC milling and turning', 'FDM and resin 3D printing', 'Silicone molding', 'Laser cutting', 'Sheet metal fabrication', 'Sand casting', 'Dynamometer testing', 'Sensor calibration and data acquisition'] },
    { group: 'Programming & electronics', items: ['Python', 'Embedded C++', 'Arduino / Teensy', 'I²C', 'UR5e robot control'] },
  ],
  tagline:
    "Mechanical engineering student at Johns Hopkins working on robotic hands and the sensors that go in them.",
  email: 'lfeng22@jh.edu',
  linkedin: 'https://www.linkedin.com/in/lucas-feng',
  github: 'https://github.com/lucasfeng7',
  resumePath: '/resume.pdf',
} as const;

export const nav = [
  { href: '/#projects', label: 'Projects' },
  { href: '/#about', label: 'About' },
  { href: '/resume', label: 'Resume' },
] as const;
