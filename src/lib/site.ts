export const site = {
  name: 'Lucas Feng',
  role: 'Mechanical Engineering, Johns Hopkins University',
  heroGreeting: "Hi, I'm Lucas.",
  heroBio:
    "I'm a mechanical engineering student at Johns Hopkins. I build hardware for robotic hands: actuators, force and tactile sensors, and the calibration that makes their data trustworthy.",
  about: [
    "I'm a mechanical engineering student at Johns Hopkins University. In the SciPhy Laboratory I lead hardware development for a human-scale, open-source robotic hand with quasi-direct-drive actuation, backdrivability, and force/torque sensing. Before that, I built force and tactile sensors in the Neuroengineering and Biomedical Instrumentation Laboratory and presented my force sensor at an IEEE/RSJ IROS 2026 workshop.",
    'I build instrumented hardware end to end: CAD, nonlinear FEA, fabrication, test rigs, calibration, and the data analysis that proves it works.',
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
    'Mechanical engineering student who builds instrumented hardware end to end: CAD, nonlinear FEA, fabrication, test rigs, calibration, and the data analysis that proves it works.',
  email: 'lfeng22@jh.edu',
  linkedin: 'https://www.linkedin.com/in/lucas-feng',
  github: 'https://github.com/lucasfeng7',
  resumePath: '/resume.pdf',
} as const;

export const nav = [
  { href: '/#projects', label: 'Projects' },
  { href: '/#about', label: 'About' },
  { href: '/resume', label: 'Résumé' },
] as const;
