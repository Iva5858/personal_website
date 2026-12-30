import type { Project } from '../data';

export const knolling: Project = {
  id: 11,
  title: 'Robotic Knolling (Creative Machines Lab)',
  shortTitle: 'Robotic knolling',
  description:
    "I'm doing this research in Prof. Hod Lipson's Creative Machines Lab at Columbia. The robot looks at a messy pile of LEGO bricks and tidies it. I don't give it sorting rules; it learns what \"tidy\" means from examples. It works in simulation so far, and a full paper is planned.",
  technologies: ['Python', 'PyTorch', 'Computer Vision', 'Robot Simulation'],
  category: 'Robotics Research',
  topics: ['Robotics', 'Machine learning', 'Research'],
  image: '/images/projects/project11/cover.webp',
  imageColor: '#efefec',
  tagline: "I'm teaching a robot to tidy LEGO bricks by showing it examples.",
  timeframe: 'November 2026 - Present',
  current: true,
  interactive: false,
  details: `The idea
Knolling means laying objects out neatly, side by side. People do it without thinking, but "tidy" is hard to write down as rules, and the same bricks can be tidied in more than one way. So the robot learns it from examples instead.

What goes in and what comes out
The input is one photo of the pile from a camera above the table. The output is a new place for every brick, so that together they make a tidy arrangement.

What I work on
- Finding every brick in the photo, including in crowded piles.
- Learning tidy layouts from examples, with no LLM deciding where things go.
- Building the simulated scenes used for training and testing.

Where it stands
This is early, unpublished work. Everything so far runs in simulation, and it has not been tried on a real robot yet. A full paper is planned.

Want to know more?
I keep the method and results off this page until the paper is out, but I am happy to talk about them in more depth. Reach me through the contact page.`,
};
