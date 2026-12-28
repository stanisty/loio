import { type Meta, type StoryObj } from "@storybook/react-vite";
import { Tabs } from "./tabs";
import { TabsContent, TabsList, TabsTrigger } from "./components";

const meta: Meta = {
  title: "Components/Atoms/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  argTypes: {
    border: {
      control: "boolean",
      description: "Show tabsList border",
    },
  },
};

export default meta;

type Story = StoryObj;

export const Basic: Story = {

  render: () => {
    return (
      <div>
        <Tabs defaultValue="tab-1">
          <TabsList>
            <TabsTrigger value="tab-1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab-2">Tab 2</TabsTrigger>
            <TabsTrigger disabled value="tab-3">
              Tab 3
            </TabsTrigger>
          </TabsList>
          <TabsContent value="tab-1">
            <div>Tab 1</div>
          </TabsContent>
          <TabsContent value="tab-2">
            <div>Tab 2</div>
          </TabsContent>
        </Tabs>
      </div>
    );
  },
};
