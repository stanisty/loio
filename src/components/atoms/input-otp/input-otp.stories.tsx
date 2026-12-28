import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputOTPGroup, InputOTPSeparator, InputOTPSlot } from './components';
import { InputOtp } from './input-otp';

const meta: Meta = {
  title: 'Components/Atoms/InputOTP',
};

export default meta;

export const Basic: StoryObj = {
  render: () => (
    <InputOtp maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOtp>
  ),
};
