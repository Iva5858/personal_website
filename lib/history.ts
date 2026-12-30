export interface Stop {
  city: string;
  country: string;
  years: string;
  story: string;
  work: { name: string; role: string; dates: string; what: string; href?: string }[];
}

/** "Where I've been" on the home page, from the start to today. Keep it in step with the résumé. */
export const history: Stop[] = [
  {
    city: 'Medellín', country: 'Colombia', years: 'Until 2023',
    story: 'I grew up here. In high school I got into robotics through FRC, and I had my first two programming jobs.',
    work: [
      { name: 'FRC Team 7403, Lightning Blue Lizards', role: 'Programming lead, then team captain', dates: 'Until 2023', what: 'My high school’s team in the FIRST Robotics Competition. I led the programming, and ended up as captain.' },
      { name: 'Auteco', role: 'Intern', dates: 'June 2022 to April 2023', what: 'I built a chatbot that lets people switch off their motorcycle’s ignition remotely if it gets stolen.' },
      { name: 'Bonnett Analytics', role: 'Junior Software Engineer', dates: 'November 2022 to May 2023', what: 'I built an API for an insurance company’s internal systems, in Python, Flask and MongoDB.' },
    ],
  },
  {
    city: 'Lisbon', country: 'Portugal', years: '2023 to 2024',
    story: 'I was torn between aerospace engineering and data science. I chose data science, together with business, and moved to Europe for a double bachelor’s at the University of London and Forward College. The program changes city every year, and Lisbon was the first. I kept learning robotics and computer science on the side, because I liked them.',
    work: [
      { name: 'Opplane', role: 'Data Science Intern', dates: 'June to August 2025', what: 'I came back for a summer to build an LLM pipeline that sorts bank transactions into categories.' },
    ],
  },
  {
    city: 'Paris', country: 'France', years: '2024 to 2025',
    story: 'My second year, and the one where I co-founded two projects.',
    work: [
      { name: 'Autsai', role: 'Founding Data Scientist and Software Developer', dates: 'September 2024 to April 2025', what: 'I led the data backend of an app that finds you a hiking partner. We were a team of three.' },
      { name: 'Project NoCap', role: 'Technical co-founder', dates: 'September 2024 to June 2025', what: 'I built an AI fact-checker for Instagram, which later got me into Vera.', href: '/projects/5' },
    ],
  },
  {
    city: 'Berlin', country: 'Germany', years: '2025 to 2026',
    story: 'My last year. I finished both degrees in June 2026, with first-class honors.',
    work: [
      { name: 'Flix', role: 'Technical Consultant', dates: 'September 2025 to March 2026', what: 'In a team of five, I worked on how Flix recognizes its employees. We interviewed 40 people, and I built the web app that came out of it.' },
      { name: 'Vera', role: 'AI Engineer Intern', dates: 'June to September 2026, remote', what: 'I co-built the Instagram side of a free fact-checking service.', href: '/projects/8' },
      { name: 'Forward College', role: 'Research Assistant', dates: 'June 2026 to now', what: 'I’m a co-author on a study about coming up with ideas with an AI.', href: '/projects/7' },
    ],
  },
  {
    city: 'New York', country: 'United States', years: '2026 to now',
    story: 'For my master’s I got the chance to go deep into robotics and AI, so I took it. I’m doing an MS in AI at Columbia, focused on robotics and perception, until December 2027.',
    work: [
      { name: 'Juan, my walking robot', role: 'Solo project, Robotics Studio', dates: 'August 2026 to now', what: 'I designed and built a two-legged robot, and taught him to walk in simulation and then for real.', href: '/projects/9' },
      { name: 'Columbia Space Initiative', role: 'Rockets Mission, Electronics subteam', dates: 'August 2026 to now', what: 'I got back to aerospace after all: I’m helping write the software that tells our rocket where it is.', href: '/projects/12' },
      { name: 'Private data imputation', role: 'Team project with the EIB and the ECB', dates: 'August 2026 to now', what: 'Four of us are working on filling gaps in sensitive data without exposing anyone.', href: '/projects/10' },
      { name: 'Creative Machines Lab', role: 'Research with Prof. Hod Lipson', dates: 'November 2026 to now', what: 'I’m teaching a robot to tidy up by showing it examples.', href: '/projects/11' },
    ],
  },
];
