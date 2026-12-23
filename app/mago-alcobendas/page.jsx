import { locations } from '@/lib/locations';
import LocationPageTemplate from '@/components/LocationPageTemplate';
import { getGoogleReviewsStats, replaceReviewCountInText } from '@/lib/googleReviews';

export const revalidate = 86400;

const location = locations.find(l => l.slug === 'alcobendas');

export async function generateMetadata() {
  const { reviewCount } = await getGoogleReviewsStats();
  const description = replaceReviewCountInText(location.description, reviewCount);
  return {
    title: {
      absolute: location.meta_title || `${location.title} | Ángel Ruiz | Mago e Ilusionista`
    },
    description,
    alternates: {
      canonical: 'https://angelruiz.world/mago-alcobendas',
    },
    keywords: location.keywords,
    openGraph: {
      title: location.meta_title || location.title,
      description,
      url: `https://angelruiz.world/mago-${location.slug}`,
      siteName: 'Ángel Ruiz | Mago e Ilusionista',
      locale: 'es_ES',
      type: 'website',
      images: [{
        url: location.images && location.images[0] ? `https://angelruiz.world${location.images[0]}` : 'https://angelruiz.world/images/foto-bio.webp',
        width: 1200,
        height: 630,
        alt: `${location.title} - Ángel Ruiz Mago e Ilusionista`,
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: location.meta_title || location.title,
      description,
      images: [
        location.images && location.images[0] ? `https://angelruiz.world${location.images[0]}` : 'https://angelruiz.world/images/foto-bio.webp'
      ],
    },
  };
}

export default async function Page() {
  const reviewsStats = await getGoogleReviewsStats();
  return <LocationPageTemplate location={location} allLocations={locations} reviewsStats={reviewsStats} />;
}
