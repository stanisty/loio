import { type Meta, type StoryObj } from '@storybook/react-vite';
import { CardsSection } from './cards-section';
import { DocumentCard } from '../document-card';

const meta: Meta = {
  title: 'Components/Organisms/Cards/Cards Section',
  component: CardsSection,
  tags: ['autodocs'],
  decorators: (Story) => (
    <div className="flex">
      <div className="w-58.5" /> <Story />
    </div>
  ),
};

export default meta;

type Story = StoryObj<typeof CardsSection>;

type Document = {
  name: string;
  updatedAt: string;
  thumbnailUrl: string;
};

const DOCUMENTS: Document[] = [
  {
    name: 'Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
  {
    name: 'Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
];
export const Basic: Story = {
  args: {
    mode: 'grid',
    renderItem: (_document, index) => {
      const document = _document as Document;

      return (
        <DocumentCard
          mode="grid"
          key={index}
          document={document}
          isFirst={!index}
          isLast={index === DOCUMENTS.length - 1}
        />
      );
    },
    subTitle: 'Recommended Documents',
    data: DOCUMENTS,
    listClassName: 'max-md:grid-cols-2',
    wrapperClassName: 'w-full',
  },
};
