import type { Meta, StoryObj } from '@storybook/react';
import { Board } from '../features/reversi/components/Board';
import { createInitialBoard } from '../features/reversi/reversiLogic';

const meta = {
  title: 'Reversi/Board',
  component: Board,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Board>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initial: Story = {
  args: {
    board: createInitialBoard(),
    validMoves: [
      { row: 2, col: 3 },
      { row: 3, col: 2 },
      { row: 4, col: 5 },
      { row: 5, col: 4 },
    ],
    onCellClick: (row, col) => console.log(`Cell clicked: ${row}, ${col}`),
  },
};

export const Empty: Story = {
  args: {
    board: Array(8).fill(null).map(() => Array(8).fill(0)),
    validMoves: [],
    onCellClick: (row, col) => console.log(`Cell clicked: ${row}, ${col}`),
  },
};