import { HomePage } from './components/HomePage';
import { FeaturedProjects } from './components/FeaturedProjects';
import { featuredProjectIds, getProjectById } from './projects/data';
import { withLiveViews } from '@/lib/youtube';

export default async function Home() {
  const featured = featuredProjectIds.flatMap((id) => getProjectById(id) ?? []);
  return <HomePage featured={<FeaturedProjects projects={await withLiveViews(featured)} />} />;
}
