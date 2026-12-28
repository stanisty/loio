import { useState } from 'react';
import { type Meta, type StoryObj } from '@storybook/react-vite';
import * as Icons from './index';

const iconEntries = Object.entries(Icons) as [string, React.ComponentType<{ color?: string }>][];

const IconsGallery = () => {
  const [search, setSearch] = useState('');

  const filteredEntries = iconEntries.filter(([name]) => name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{padding: "16px"}}>
      <input
        type="text"
        placeholder="Search icons..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        style={{ width: '100%', padding: '8px 12px', marginBottom: '24px', fontSize: '14px' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px' }}>
        {filteredEntries.map(([name, Icon]) => (
          <div
            key={name}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              padding: '8px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
            }}
          >
            <div style={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Icon />
            </div>
            <span style={{ fontSize: '12px', textAlign: 'center', wordBreak: 'break-word' }}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const meta: Meta<typeof IconsGallery> = {
  title: 'Foundations/Icons',
  component: IconsGallery,
};

export default meta;

type Story = StoryObj<typeof IconsGallery>;

export const AllIcons: Story = {};
