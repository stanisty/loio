import type { Meta, StoryObj } from '@storybook/react-vite';
import { TemplateCard } from './template-card';

const meta: Meta<typeof TemplateCard> = {
  title: 'Components/Organisms/Cards/TemplateCard',
  component: TemplateCard,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['periwinkle', 'melon', 'lilac', 'sunset', 'blue'],
    },
    tone: {
      control: 'select',
      options: ['soft', 'vivid'],
    },
  },
};

const TEMPLATES = [
  {
    name: 'Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
    downloads: 12999,
    href: '/',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
    downloads: 19,
    href: '/',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
    downloads: 1299,
    href: '/',
  },
];

export default meta;

type Story = StoryObj<typeof TemplateCard>;

export const Basic: Story = {
  args: {
    color: 'periwinkle',
  },
  render: (props) => (
    <ul
      className={
        'grid [grid-template-columns:repeat(7,minmax(200px,1fr))] gap-8.5 max-2xl:[grid-template-columns:repeat(5,minmax(200px,1fr))] max-xl:[grid-template-columns:repeat(3,minmax(200px,1fr))]'
      }
    >
      {TEMPLATES.map((template, i) => (
        <TemplateCard {...props} template={template} key={i} />
      ))}
    </ul>
  ),
};
