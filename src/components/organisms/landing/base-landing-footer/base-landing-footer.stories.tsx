import type { Meta, StoryObj } from '@storybook/react-vite';
import { BaseLandingFooter } from './base-landing-footer';
import { LinkedInIcon, XIcon } from '@/icons';

const meta: Meta<typeof BaseLandingFooter> = {
  title: 'Components/Organisms/Landing/BaseLandingFooter',
  component: BaseLandingFooter,
  decorators: [
    (Story) => (
      <div className="bg-paper-100 flex h-screen flex-col justify-end">
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const Basic: StoryObj<typeof BaseLandingFooter> = {
  args: {
    socials: [
      {
        href: '/',
        icon: <LinkedInIcon />,
        key: 'linked-in',
        label: 'LinkedIn',
      },
      {
        href: '/',
        icon: <XIcon />,
        key: 'x',
        label: 'X',
      },
    ],
    location: '100 Duffy Avenue, Suite 510, Hicksville, NY, 11801, USA',
    contactEmail: 'support@lawrina.org',
    domain: 'loio.com',
    mainLinksSections: [
      {
        title: 'Products',
        key: 'products',
        links: [
          { children: 'Sign', href: '/' },
          { children: 'Edit', href: '/' },
          { children: 'Invoice', href: '/' },
          { children: 'Word Editor', href: '/' },
        ],
      },
      {
        title: 'Templates',
        key: 'templates',
        links: [
          { children: 'Find a Template', href: '/' },
          {
            children: 'Most Popular',
            href: '/',
            popoverContent: {
              title: 'Most Popular Templates',
              links: [
                { children: 'Non-Disclosure Agreement', href: '/' },
                { children: 'Trademark License Agreement', href: '/' },
                { children: 'Employment Contract', href: '/' },
                { children: 'Demolition Contract', href: '/' },
                { children: 'Non-Disclosure Agreement', href: '/' },
                { children: 'Trademark License Agreement', href: '/' },
                { children: 'Employment Contract', href: '/' },
                { children: 'Demolition Contract', href: '/' },
                { children: 'Employment Contract', href: '/' },
                { children: 'Demolition Contract', href: '/' },
              ],
            },
          },
          { children: 'Business & Operations', href: '/' },
          { children: 'HR & Hiring', href: '/' },
        ],
      },
      {
        title: 'Resources',
        key: 'resources',
        links: [
          { children: 'Use Cases', href: '/' },
          { children: 'Legality', href: '/' },
          { children: 'Industries', href: '/' },
          { children: 'Case Studies', href: '/' },
        ],
      },
      {
        title: 'Company',
        key: 'company',
        links: [
          { children: 'Our Team & Mission', href: '/' },
          { children: 'Blog', href: '/' },
          { children: 'Contact Us', href: '/' },
        ],
      },
    ],
    subLinks: [
      {
        children: 'Terms of Service',
        href: '/',
      },
      {
        children: 'Cookie Policy',
        href: '/',
      },
      {
        children: 'Privacy Policy',
        href: '/',
        className: 'col-span-2',
      },
    ],
  },
};
