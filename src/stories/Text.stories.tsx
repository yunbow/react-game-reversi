import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '../components/Text';

const meta = {
  title: 'Components/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['title', 'score', 'turn', 'winner'],
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Title: Story = {
  args: {
    children: 'リバーシゲーム',
    variant: 'title',
  },
};

export const Score: Story = {
  args: {
    children: '黒: 2',
    variant: 'score',
  },
};

export const Turn: Story = {
  args: {
    children: '黒の番です',
    variant: 'turn',
  },
};

export const Winner: Story = {
  args: {
    children: '黒の勝ち: 32 対 30',
    variant: 'winner',
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: '#000', padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
};