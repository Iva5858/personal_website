import type { Project } from '../data';

export const mnist: Project = {
  id: 2,
  title: 'Handwritten Digit Recognition with Neural Networks',
  shortTitle: 'Handwritten digits',
  description:
    "I wrote this neural network from scratch with NumPy when I knew only the basics of machine learning. I wanted to understand what actually happens inside one, so there is no deep learning framework: the forward pass, backpropagation and gradient descent are all plain matrix operations.",
  technologies: ['Python', 'NumPy', 'Matplotlib', 'Tkinter', 'PIL (Pillow)', 'Poetry'],
  category: 'Machine Learning',
  topics: ['Machine learning'],
  image: '/images/projects/project2/cover.webp',
  imageColor: '#0a0a0a',
  tagline: "I wrote a neural network from scratch to understand how they work. Draw a digit and it will read it.",
  highlights: [
    { value: '93%', label: 'of new digits read correctly' },
    { value: '32,430', label: 'parameters' },
    { value: '0', label: 'deep learning frameworks' },
  ],
  timeframe: 'December 2023 - January 2024',
  interactive: true,
  githubUrl: 'https://github.com/Iva5858/neural-network-from-scratch-mnist',
  details: `The network
- 784 inputs (a 28x28 pixel image), two hidden layers of 40 and 20 neurons, and 10 outputs, one per digit.
- Every neuron uses the sigmoid function, so its value stays between 0 and 1.
- The 10 outputs are independent, so they do not add up to 100%. The highest one is the answer.

Training
- It trains on 40,000 images from the MNIST dataset, one at a time, for three passes. Another 20,000 images are held out to test it.
- Backpropagation works out how much each weight contributed to the squared error, layer by layer, and nudges it the other way.
- The learning rate, 0.07, was found by trial and error.

The version on this page
- The original program never saved its weights, so I retrained it with the same code and settings and a fixed random seed. It reads 93.2% of the 20,000 held-out digits correctly.
- The original opened a desktop window with a drawing canvas. This one runs in the browser and also centers your drawing the way MNIST images are centered.

Limits
- It has only seen MNIST, so unusual handwriting or anything that is not a digit still gets an answer.
- Sigmoid with squared error is good for learning but not the state of the art. A convolutional network would read digits more accurately, because it uses the fact that nearby pixels belong together.
- It trains on one image at a time. Batches and an optimizer such as Adam are natural next steps.`,
};
