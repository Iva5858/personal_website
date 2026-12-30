import { permanentRedirect } from 'next/navigation';

// The demo now lives on the project page.
export default function DigitRecognitionDemo() {
  permanentRedirect('/projects/2');
}
