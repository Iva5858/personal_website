import { permanentRedirect } from 'next/navigation';

// The demo now lives on the project page.
export default function WordleDemo() {
  permanentRedirect('/projects/1');
}
