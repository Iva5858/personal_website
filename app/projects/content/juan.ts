import type { Project } from '../data';

export const juan: Project = {
  id: 9,
  title: 'Juan: Sim-to-Real RL Walking for a Bipedal Robot',
  shortTitle: 'Juan, my walking robot',
  description:
    "Juan is a 43 cm robot with two legs and 8 servos. I designed him, 3D-printed him and taught him to walk on my own, for Columbia's Robotics Studio class. He learned in simulation (MuJoCo, with PPO) and walked for real on the first try; a later speed policy reached 0.45 m/s over its fastest second. The design, code and trained policies are open source, so you can build one too.",
  tagline: "I built him, he learned to walk in simulation, and then he walked for real on the first try.",
  highlights: [
    { value: '~10B', label: 'simulated steps' },
    { value: '0.45 m/s', label: 'fastest second' },
    { value: '$500–600', label: 'in parts' },
  ],
  youtube: {
    id: '-csHA_1Gp98',
    title: 'I built a robot that taught itself to walk for just $500 (and you can build one too)',
    views: 68911, // 2026-12-30
    chapters: [
      { at: 0, label: 'Juan falls a lot' },
      { at: 21, label: 'Why two legs' },
      { at: 52, label: 'Sketch, math and CAD' },
      { at: 93, label: 'First prints, first leg' },
      { at: 118, label: 'Version 1, and what it cost' },
      { at: 136, label: 'Learning to walk in simulation' },
      { at: 182, label: 'First steps on the real robot' },
      { at: 212, label: 'Live demo in class' },
      { at: 236, label: 'Version 2: the diet' },
      { at: 284, label: 'Push test' },
      { at: 308, label: 'The rice test' },
      { at: 346, label: 'Getting back up' },
      { at: 369, label: 'Follow mode' },
      { at: 415, label: 'Top speed: 45 cm/s' },
      { at: 458, label: 'Open source' },
      { at: 479, label: 'Bloopers' },
    ],
  },
  technologies: ['Python', 'PyTorch', 'Stable-Baselines3', 'PPO', 'MuJoCo', 'Reinforcement Learning', 'NumPy', 'Raspberry Pi', 'Onshape', 'OpenCV', 'Computer Vision'],
  category: 'Robotics & Reinforcement Learning',
  topics: ['Robotics', 'Machine learning'],
  timeframe: 'August 2026 - Present',
  current: true,
  interactive: false,
  githubUrl: 'https://github.com/Iva5858/juan_learns_to_walk',
  image: '/images/projects/project9/juan_cover.jpg',
  video: '/images/projects/project9/juan_walking.mp4',
  galleryTitle: 'In Simulation',
  youtubePlaylist: 'PLZOkFlBHlh6M', // "Juan Learns to Walk": sine gait, shoves, ice, slats, ramp, getup, dance, turn in place, speed changes
  details: `The robot
- 43 cm tall and 1.7 kg with batteries, with 8 servos (4 joints per leg), designed in Onshape and 3D-printed.
- A Raspberry Pi 4 runs the walking policy on board at 50 Hz, using NumPy only.

Training
- PPO (Stable-Baselines3, PyTorch) in the MuJoCo simulator: 287 training runs and about 10 billion simulated steps, or about 6 years of walking, in about 250 hours on one laptop CPU.
- An asymmetric actor-critic that is mirror-symmetric, so the left and right legs learn the same gait.
- Every policy trains on randomized physics, servo delay and shoves, so it copes with a robot that differs from the simulated one.

Closing the gap between simulator and robot
- The simulated servos did not behave like the real ones, so I fitted the servo model to logs recorded on the robot. Replaying those logs in the simulator, the joint error fell from 7.2° to 4.7° RMS.

On the real robot
- It walked on the first try, on October 23, 2026.
- The everyday policy walks at 0.15–0.17 m/s and turns on command.
- The speed policy averages 0.32 m/s and reached 0.45 m/s over its fastest second.
- Follow mode uses the camera to track a person and walks about 1 m behind them.

What still goes wrong
- The speed policy fell in 8 of its 9 runs, and it cannot steer.
- Getting up from lying face down works in the simulator, but not yet on the robot.
- No current policy walks backward or sideways on the robot, though the everyday walking policy can turn.`,
};
