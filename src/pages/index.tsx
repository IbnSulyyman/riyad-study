import { NextSeo } from 'next-seo';
import Page from '@/components/page';
import Header from '@/components/header';
import VideoSection from '@/components/video-section';
import ListSection from '@/components/list-section';
import FeatureSection from '@/components/feature-section';
import WhyyouSection from '@/components/why-you';
import CasesSection from '@/components/cases-section';
import SocialProof from '@/components/social-proof';
import PricingTable from '@/components/pricing-table';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <Page>
      <NextSeo
        title="Riyad Agency"
        description="Riyad Study Agency — your trusted partner for admission guidance, study placement, and scholarship opportunities in Egypt and beyond."
      />
      <Header />
      <main>
        <ListSection />
        <FeatureSection />
        <WhyyouSection />
        <CasesSection />
        <VideoSection />
        <SocialProof />
        <PricingTable />
      </main>
      <Footer />
    </Page>
  );
}
