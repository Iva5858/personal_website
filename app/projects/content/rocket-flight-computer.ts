import type { Project } from '../data';

export const rocketFlightComputer: Project = {
  id: 12,
  title: 'Rocket Flight Computer (Columbia Space Initiative)',
  shortTitle: 'Rocket flight computer',
  description:
    "I'm on the Electronics subteam of the Columbia Space Initiative's Rockets Mission. I'm helping write the C++ extended Kalman filter that combines motion sensors (IMU) and GPS, so the flight computer can track the rocket through supersonic flight.",
  technologies: ['C++', 'Extended Kalman Filter', 'Sensor Fusion', 'IMU', 'GPS', 'Embedded Systems'],
  category: 'Embedded & State Estimation',
  topics: ['Robotics'],
  image: '/images/projects/project12/cover.webp',
  tagline: "I'm helping write the software that tells a supersonic rocket where it is.",
  timeframe: 'August 2026 - Present',
  current: true,
  interactive: true,
};
