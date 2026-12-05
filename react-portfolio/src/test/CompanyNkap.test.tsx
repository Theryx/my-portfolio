import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import CompanyRouter from '../pages/companies/CompanyRouter';

vi.mock('../lib/api', () => {
  const mockCompany = {
    id: 'nkap',
    name: 'NKAP Sarl',
    slug: 'nkap',
    role: 'Web & Product Design Showcase',
    tagline: 'Websites and web applications designed for clarity, speed, and real-world use.',
    hero_title: 'Ndouken Theryx',
    hero_subtitle:
      'A curated directory of ten websites and web applications designed across clean energy, fintech, e-commerce, non-profit research, and daily operations.',
    badges: ['Web Design', 'E-commerce', 'Web Applications'],
    social_links: {
      email: 'ndouken@gmail.com',
      linkedin: 'https://www.linkedin.com/in/ndoukentheryx',
    },
    about_content: {
      location: 'Douala, Cameroon',
      languages: 'English and French',
      education: [
        {
          degree: 'Masters in Engineering, Land Survey',
          school: 'National Advanced School of Public Works, Yaounde',
          period: 'Aug 2015 - Sep 2020',
        },
      ],
      skills: ['Responsive website design', 'E-commerce storefronts & checkout flows'],
      certifications: [{ name: 'Google Project Management Certificate', meta: 'Completed Nov 2026' }],
      faqs: [
        {
          question: 'What types of websites do you design?',
          answer: 'Corporate websites, e-commerce stores, and interactive web applications.',
        },
      ],
    },
  };

  const mockProjects = [
    {
      id: 'chari-energies',
      tag: 'E-commerce',
      title: 'Chari Energies',
      role: 'Web Designer',
      period: '2026',
      location: 'Douala, Cameroon',
      site: 'https://www.charienergies.com',
      tagline: 'Solar-hybrid backup power showcase and solar equipment online store.',
      description: 'Solar-hybrid backup power showcase and equipment store for Cameroon.',
      image: 'charienergies-home.png',
      responsibilities: [],
      is_hidden: false,
      content_blocks: [
        {
          type: 'intro',
          heading: 'Clean energy showcase and online store',
          text: 'Built for homes, businesses, and rural communities.',
        },
      ],
    },
    {
      id: 'paysika_default',
      tag: 'Business & NGO',
      title: 'PaySika',
      role: 'UX Design Lead',
      period: '2021 - 2026',
      location: 'Douala, Cameroon',
      site: 'https://www.paysika.co',
      tagline: 'Public website and digital banking platform for a Central African neobank.',
      description: 'Public website and neobank experience.',
      image: 'PaySika website.PNG',
      responsibilities: [],
      is_hidden: false,
      content_blocks: [],
    },
    {
      id: 'louci-finance',
      tag: 'Web Apps',
      title: 'Louci',
      role: 'Creator',
      period: '2026',
      location: 'Cameroon',
      site: 'https://finance-os-one-eosin.vercel.app',
      tagline: 'Personal finance web app in XAF with safe-to-spend forecasts.',
      description: 'Personal finance PWA.',
      image: 'louci-dashboard.png',
      responsibilities: [],
      is_hidden: false,
      content_blocks: [],
    },
  ];

  return {
    getCompanyBySlug: vi.fn(() => Promise.resolve(mockCompany)),
    getProjectsByProfile: vi.fn(() => Promise.resolve(mockProjects)),
    getBlogPostsByProfile: vi.fn(() => Promise.resolve([])),
  };
});

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/c/:slug/*" element={<CompanyRouter />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('NKAP Vitrine mini-site', () => {
  it('renders Home with websites, category filters, and Gallery/Index switcher without Writing', async () => {
    renderAt('/c/nkap');

    await waitFor(
      () => {
        expect(screen.getByRole('heading', { name: 'Websites designed and shipped.' })).toBeInTheDocument();
        expect(screen.getByText('Chari Energies')).toBeInTheDocument();
        expect(screen.getByText('PaySika')).toBeInTheDocument();
        expect(screen.getByText('Louci')).toBeInTheDocument();
      },
      { timeout: 4000 }
    );

    expect(screen.getByRole('link', { name: 'Websites' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Writing' })).not.toBeInTheDocument();

    // Roles should not appear on showcase cards
    expect(screen.queryByText('UX Design Lead')).not.toBeInTheDocument();

    // Filter by E-commerce
    fireEvent.click(screen.getByRole('tab', { name: /E-commerce/i }));
    expect(screen.getByText('Chari Energies')).toBeInTheDocument();
    expect(screen.queryByText('Louci')).not.toBeInTheDocument();

    // Switch back to All and toggle to Index view
    fireEvent.click(screen.getByRole('tab', { name: /All/i }));
    fireEvent.click(screen.getByRole('button', { name: /Index/i }));
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getByText('Louci')).toBeInTheDocument();
  });

  it('renders Work directory page', async () => {
    renderAt('/c/nkap/work');

    await waitFor(
      () => {
        expect(screen.getByRole('heading', { name: 'All websites' })).toBeInTheDocument();
        expect(screen.getByText('Chari Energies')).toBeInTheDocument();
      },
      { timeout: 4000 }
    );
  });

  it('renders WorkItem with year and live link, omitting Role', async () => {
    renderAt('/c/nkap/work/chari-energies');

    await waitFor(
      () => {
        expect(screen.getByRole('heading', { name: 'Chari Energies' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Clean energy showcase and online store' })).toBeInTheDocument();
      },
      { timeout: 4000 }
    );

    expect(screen.getByText('Year')).toBeInTheDocument();
    expect(screen.getByText('2026')).toBeInTheDocument();
    expect(screen.queryByText('Role')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Visit live site/i })).toHaveAttribute(
      'href',
      'https://www.charienergies.com'
    );
  });

  it('renders About page with skills, education, and certifications', async () => {
    renderAt('/c/nkap/about');

    await waitFor(
      () => {
        expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
      },
      { timeout: 4000 }
    );

    expect(screen.getByText('Responsive website design')).toBeInTheDocument();
    expect(screen.getByText('Google Project Management Certificate')).toBeInTheDocument();
  });

  it('redirects /writing back to Home', async () => {
    renderAt('/c/nkap/writing');

    await waitFor(
      () => {
        expect(screen.getByRole('heading', { name: 'Websites designed and shipped.' })).toBeInTheDocument();
      },
      { timeout: 4000 }
    );
  });
});
