import { HomePage } from './components/HomePage';
import { featuredProjectIds, getProjectById } from './projects/data';
import { withLiveViews } from '@/lib/youtube';

export default async function Home() {
  const featured = featuredProjectIds.flatMap((id) => getProjectById(id) ?? []);
  return <HomePage featured={await withLiveViews(featured)} />;
}
