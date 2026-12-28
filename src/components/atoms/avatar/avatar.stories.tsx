import { type Meta, type StoryObj } from "@storybook/react-vite";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from ".";

const meta: Meta = {
  title: "Components/Atoms/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    src: { control: "text", description: "Source to an image" },
    fallback: {
      control: "text",
      description: "Fallback when image is not loaded",
    },
    size: {
      control: "select",
      options: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    },
  },
};

type SingleProps = {
  src: string;
  fallback: string;
  size: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
};

export default meta;
type Story = StoryObj<SingleProps>;

export const Single: Story = {
  args: {
    fallback: "CN",
    src: "https://github.com/shadcn.png",
    size: 9,
  },
  render: ({ src, fallback, size }) => (
    <div>
      <Avatar size={size}>
        <AvatarImage src={src} alt="@shadcn" />
        <AvatarFallback>{fallback}</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const Multiple: StoryObj = {
  render: () => (
    <AvatarGroup spacing="md">
      <Avatar size={9}>
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback
          initials="CN"
          backgroundColor="var(--color-roles-lilac-magnolia-1)"
          textColor="var(--color-roles-lilac-indigo)"
        />
      </Avatar>
      <Avatar size={9}>
        <AvatarImage src="https://github.com/leerob.png" alt="@leerob" />
        <AvatarFallback
          initials="LR"
          backgroundColor="var(--color-roles-sunset-lemon-1)"
          textColor="var(--color-roles-sunset-seal-brown)"
        />
      </Avatar>
      <Avatar size={9}>
        <AvatarFallback
          initials="+7"
          backgroundColor="var(--color-grey-200)"
          textColor="var(--color-dark-600)"
        />
      </Avatar>
    </AvatarGroup>
  ),
};
