import type { Metadata } from 'next';
import { getCachedServicePage } from '@/lib/data-fetching';
import ServicePageClient from './ServicePageClient';

export const revalidate = 31536000;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCachedServicePage();
  return {
    title:
      data?.hero?.metaTitle ||
      'Web Design, Next.js Development & Domain Services',
    description:
      data?.hero?.metaDescription ||
      data?.hero?.subtitle ||
      'Professional Next.js website development packages, custom web design, and domain registration services.',
  };
}

export default async function ServicePage() {
  const initialData = await getCachedServicePage();
  return <ServicePageClient initialData={initialData} />;
}
