import type { Meta, StoryObj } from '@storybook/react-vite';
import { BaseLandingHeader, LinkCard } from '@/components';

const meta: Meta = {
  title: 'Components/Organisms/Landing/BaseLandingHeader',
  component: BaseLandingHeader,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof BaseLandingHeader>;

export const Basic: Story = {
  args: {
    search: {
      value: '',
      setValue: () => null,
      content: () => (
        <div className="w-121.5 max-md:w-full">
          <ul className="flex flex-col gap-1 overflow-auto px-1 max-sm:flex-1">
            {[
              'Arbitration and dispute resolution',
              'Equipment Rental Agreement',
              'Trademark License Agreement',
              'Independent Contractor Agreement',
              'Child Care Authorization Letter',
              'Custody (Parenting Plan) Agreement',
              'Construction Subcontractor Agreement',
              'Professional Services Independent Contractor AgreementProfessional Services Independent Contractor AgreementProfessional Services Independent Contractor AgreementProfessional Services Independent Contractor Agreement',
            ].map((item) => (
              <LinkCard href="" onClick={() => {}} title={item} key={item} />
            ))}
          </ul>
        </div>
      ),
      onSubmit: () => false,
    },
    links: [
      {
        title: 'Solutions',
        href: '/',
        key: 'solutions',
        content: <></>,
      },
      {
        title: 'Templates',
        href: '/',
        key: 'templates',
        content: (
          <>
            <p>Templates</p>
          </>
        ),
      },

      {
        title: 'Pricing',
        href: '/',
        key: 'pricing',
      },

      {
        title: 'About Us',
        href: '/',
        key: 'about-us',
        content: (
          <>
            <p>About us</p>
          </>
        ),
      },
    ],
    buttons: [
      {
        key: 'login',
        children: 'Log In',
        variant: 'outline',
        className: 'max-sm:hidden',
      },
      {
        key: 'create-account',
        children: 'Create Account',
        className: 'max-sm:h-8 max-sm:py-2 max-sm:px-3 max-sm:text-xs',
      },
    ],
  },
};
