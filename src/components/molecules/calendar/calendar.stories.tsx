import type {Meta, StoryObj} from '@storybook/react-vite';
import {Calendar} from "./calendar";
import {useState} from "react";

const meta: Meta = {
  title: 'Components/Molecules/Calendar',
  component: Calendar,
}

export default meta;

export const Basic: StoryObj = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date())
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border shadow-sm"
        captionLayout="dropdown"
      />
    )
  }
}
