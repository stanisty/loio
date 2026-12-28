import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta = {
  title: 'Components/Atoms/Typography',
};

export default meta;

const COLUMNS = [
  'font-normal',
  'font-regular',
  'font-medium',
  'font-semibold',
  'font-bold',
  'font-extrabold',
  'font-black',
] as const;

const ROWS = ['text-2xs', 'text-1.5xs', 'text-xs', 'text-sm', 'text-base', 'text-xl', 'text-2xl', 'text-3xl'] as const;

export const Basic: StoryObj = {
  render: () => (
    <div className="flex">
      {COLUMNS.map((column) => (
        <div key={column} className="w-80">
          <h2 className={'text-celtic-blue-100 font-medium max-md:text-xl'}>{column}</h2>

          <ul className="flex flex-col gap-2 mt-2 pt-2 border-t border-t-border px-2">
            {ROWS.map((row) => (
              <li key={row} className={`${column} ${row}`}>
                {row} {column}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  ),
};
