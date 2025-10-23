import type { Meta, StoryObj } from '@storybook/react';
import { ReversiGame } from '../features/reversi/ReversiGame';

const meta = {
  title: 'Reversi/ReversiGame',
  component: ReversiGame,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ReversiGame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};