import type { Meta, StoryObj } from '@storybook/react';
import { Controls } from '../features/reversi/components/Controls';

const meta = {
  title: 'Reversi/Controls',
  component: Controls,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Controls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CanPass: Story = {
  args: {
    canPass: true,
    onReset: () => console.log('Reset clicked'),
    onPass: () => console.log('Pass clicked'),
  },
};

export const CannotPass: Story = {
  args: {
    canPass: false,
    onReset: () => console.log('Reset clicked'),
    onPass: () => console.log('Pass clicked'),
  },
};