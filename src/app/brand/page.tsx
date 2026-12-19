import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PortfolioProvider } from '@/context/PortfolioContext';
import { Nav } from '@/components/Nav';
import { AlsoExplore } from '@/components/AlsoExplore';
import { SiteFooter } from '@/components/SiteFooter';
import { BackToTop } from '@/components/BackToTop';
import { JsonLd } from '@/components/JsonLd';
import {
  CaseStudyRow,
  DisciplineHeader,
} from '@/components/CaseStudyIndex';
import { getAllProjects } from '@/lib/projects';
import { projectInCategory } from '@/lib/projectCategories';
import {
  getBrandProjectMeta,
  getSupportingImages,
  sortBrandGallery,
} from '@/lib/portfolioSections';
import { breadcrumbSchema, collectionSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';
import { getTrack } from '@/lib/tracks';
import { defaultProfile } from '@/data/profile';

const track = getTrack('brand');

export const metadata: Metadata = pageMetadata({
  title: track.meta.title,
  description: track.meta.description,
  path: '/brand',
  keywords: track.meta.keywords,
});

export default function BrandTrackPage() {
  const projects = getAllProjects();
  const brandProjects = sortBrandGallery(
    projects.filter((project) => projectInCategory(project, 'brand')),
  );
  const items = brandProjects.map((project) => ({
    name: project.title,
    path: `/projects/${project.slug}`,
  }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Brand Design', path: '/brand' },
          ]),
          collectionSchema({
            name: 'Brand Design Portfolio',
            description: track.meta.description,
            path: '/brand',
            items,
          }),
        ]}
      />
      <PortfolioProvider>
        <Nav />
        <main className="bg-white font-ios text-ios-ink">
          <DisciplineHeader
            eyebrow={`Visual identity & campaigns — ${String(brandProjects.length).padStart(2, '0')} projects`}
            title="Brand Design"
            lead={track.lead}
            stats={[
              { label: 'Projects', value: String(brandProjects.length).padStart(2, '0') },
              { label: 'Focus', value: 'Identity' },
              { label: 'Base', value: 'Lagos, NG' },
            ]}
          />

          <section aria-label="Brand design case studies">
            {brandProjects.map((project, index) => {
              const meta = getBrandProjectMeta(project.slug);
              const supporting = getSupportingImages(project, 3);

              return (
                <CaseStudyRow
                  key={project.slug}
                  project={project}
                  index={index}
                  href={`/projects/${project.slug}`}
                  eyebrow="Brand case study"
                  tags={meta.disciplines}
                  priority={index === 0}
                >
                  {supporting.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {supporting.map((image) => (
                        <Link
                          key={image.src}
                          href={`/projects/${project.slug}`}
                          tabIndex={-1}
                          aria-hidden="true"
                          className="group/thumb relative aspect-[4/3] overflow-hidden rounded-xl border border-black/[0.06] bg-[#F2F2EF] focus-visible:outline-none"
                        >
                          <Image
                            src={image.src}
                            alt=""
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover/thumb:scale-[1.05]"
                            sizes="(max-width: 1024px) 30vw, 18vw"
                            quality={80}
                          />
                        </Link>
                      ))}
                    </div>
                  )}
                </CaseStudyRow>
              );
            })}
          </section>
        </main>
        <AlsoExplore
          href="/product"
          label="Product Design"
          description="Research, flows, interfaces and design systems — explore the product case studies."
        />
        <SiteFooter profile={defaultProfile} />
        <BackToTop />
      </PortfolioProvider>
    </>
  );
}
