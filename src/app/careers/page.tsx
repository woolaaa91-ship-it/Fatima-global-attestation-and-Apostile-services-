import React from 'react';
import { CareersPage } from '../../components/CareersPage';

export const metadata = {
  title: 'Careers at Fatima Global Attestation | Jobs in Delhi',
  description:
    'Explore career opportunities at Fatima Global Attestation in Mayur Vihar, Delhi. We are hiring for document verification, client support, and operations roles.',
  alternates: {
    canonical: 'https://fatimaglobalattestation.com/careers',
  },
};

export default function CareersRoutePage(_props?: {
  onNavigate?: (path: string) => void;
}) {
  return <CareersPage />;
}
