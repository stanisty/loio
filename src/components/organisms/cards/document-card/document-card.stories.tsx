import type { Meta, StoryObj } from '@storybook/react-vite';
import { DocumentCard } from './document-card';
import { Container } from '../../../atoms';
import { cn } from '../../../../lib/utils';

const meta: Meta<typeof DocumentCard> = {
  title: 'Components/Organisms/Cards/DocumentCard',
  component: DocumentCard,
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['grid', 'list'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof DocumentCard>;

const DOCUMENTS = [
  {
    name: 'Lease agreement',
    updatedAt: '2014-06-10T10:06:00.000',
    thumbnailUrl:
      'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
  },
  // {
  //   name: "Lease agreement Lease agreement Lease agreement Lease agreement",
  //   updatedAt: "2014-06-10T10:06:00.000",
  //   thumbnailUrl:
  //     "https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg",
  // },
  // {
  //   name: "Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement Lease agreement",
  //   updatedAt: "2014-06-10T10:06:00.000",
  //   thumbnailUrl:
  //     "https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg",
  // },
];

export const Basic: Story = {
  args: {
    mode: 'grid',
    document: {
      name: 'IRS W9 Form',
      updatedAt: '2014-06-10T10:06:00.000',
      thumbnailUrl:
        'https://signaturely.com/wp-content/uploads/2022/08/property-management-agreement-uplead-791x1024.jpg',
    },
    mainButtonContent: 'Export',
    Image: 'img',
  },
  render: (props) => {
    return (
      <Container>
        <ul
          className={cn(
            props.mode === 'grid' &&
              "'grid gap-8.5 [grid-template-columns:repeat(7,minmax(200px,1fr))] max-2xl:[grid-template-columns:repeat(5,minmax(200px,1fr))] max-xl:[grid-template-columns:repeat(3,minmax(200px,1fr))]"
          )}
        >
          {DOCUMENTS.map((document, index) => (
            <DocumentCard
              {...props}
              key={document.name}
              document={document}
              isFirst={!index}
              badge={{
                children: 'Document',
                variant: 'declined',
              }}
              isLast={index === DOCUMENTS.length - 1}
            />
          ))}
        </ul>
      </Container>
    );
  },
};
