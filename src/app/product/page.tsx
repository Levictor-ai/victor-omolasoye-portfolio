import type { Metadata } from 'next';
import { PortfolioProvider } from '@/context/PortfolioContext';
import { Nav } from '@/components/Nav';
import { ProductShowcase } from '@/components/ProductShowcase';
import { AlsoExplore } from '@/components/AlsoExplore';
import { SiteFooter } from '@/components/SiteFooter';
import { BackToTop } from '@/components/BackToTop';
import { JsonLd } from '@/components/JsonLd';
import { getAllProjects, getProject } from '@/lib/projects';
import { projectInCategory } from '@/lib/projectCategories';
import { breadcrumbSchema, collectionSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';
import { getTrack } from '@/lib/tracks';
import { defaultProfile } from '@/data/profile';

const track = getTrack('product');

export const metadata: Metadata = pageMetadata({
  title: track.meta.title,
  description: track.meta.description,
  path: '/product',
  keywords: track.meta.keywords,
});

export default function ProductTrackPage() {
  const projects = getAllProjects();
  const productProjects = projects.filter((project) => projectInCategory(project, 'product'));
  const personal = projects.filter((project) => project.personal);
  const showcase = getProject('docintel');

  const items = [
    ...productProjects.map((project) => ({
      name: project.title,
      path: `/projects/${project.slug}`,
    })),
    ...(showcase ? [{ name: showcase.title, path: `/showcase/${showcase.slug}` }] : []),
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Product Design', path: '/product' },
          ]),
          collectionSchema({
            name: 'Product Design Portfolio',
            description: track.meta.description,
            path: '/product',
            items,
          }),
        ]}
      />
      <PortfolioProvider>
        <Nav />
        <ProductShowcase
          projects={productProjects}
          showcase={showcase}
          personal={personal}
        />
        <AlsoExplore
          href="/brand"
          label="Brand Design"
          description="Identity systems, logo design, packaging and campaigns — browse the visual archive."
        />
        <SiteFooter profile={defaultProfile} />
        <BackToTop />
      </PortfolioProvider>
    </>
  );
}
