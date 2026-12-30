import type { Project } from '../data';

export const rocketFlightComputer: Project = {
  id: 12,
  title: 'Rocket Flight Computer (Columbia Space Initiative)',
  description:
    'Flight computer firmware for the Columbia Space Initiative\'s Rockets Mission, on the Electronics subteam: a C++ extended Kalman filter that fuses IMU and GPS data to track the rocket through supersonic flight.',
  technologies: ['C++', 'Extended Kalman Filter', 'Sensor Fusion', 'IMU', 'GPS', 'Embedded Systems'],
  category: 'Embedded & State Estimation',
  topics: ['Robotics'],
  image: '/images/projects/project12/rocket.webp',
  timeframe: 'August 2026 - Present',
  current: true,
  interactive: true,
};
