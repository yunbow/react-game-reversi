import type { Meta, StoryObj } from '@storybook/react';
import { GameInfo } from '../features/reversi/components/GameInfo';

const meta = {
  title: 'Reversi/GameInfo',
  component: GameInfo,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof GameInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BlackTurn: Story = {
  args: {
    score: { black: 2, white: 2 },
    currentPlayer: 1,
  },
};

export const WhiteTurn: Story = {
  args: {
    score: { black: 15, white: 20 },
    currentPlayer: 2,
  },
};

export const GameProgress: Story = {
  args: {
    score: { black: 32, white: 30 },
    currentPlayer: 1,
  },
};