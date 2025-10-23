import type { Meta, StoryObj } from '@storybook/react';
import { GameOverModal } from '../features/reversi/components/GameOverModal';

const meta = {
  title: 'Reversi/GameOverModal',
  component: GameOverModal,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof GameOverModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BlackWins: Story = {
  args: {
    isVisible: true,
    winner: 1,
    blackScore: 35,
    whiteScore: 29,
    onNewGame: () => console.log('New game clicked'),
  },
};

export const WhiteWins: Story = {
  args: {
    isVisible: true,
    winner: 2,
    blackScore: 28,
    whiteScore: 36,
    onNewGame: () => console.log('New game clicked'),
  },
};

export const Draw: Story = {
  args: {
    isVisible: true,
    winner: 'draw',
    blackScore: 32,
    whiteScore: 32,
    onNewGame: () => console.log('New game clicked'),
  },
};

export const Hidden: Story = {
  args: {
    isVisible: false,
    winner: null,
    blackScore: 2,
    whiteScore: 2,
    onNewGame: () => console.log('New game clicked'),
  },
};