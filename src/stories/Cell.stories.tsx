import type { Meta, StoryObj } from '@storybook/react';
import { Cell } from '../features/reversi/components/Cell';

const meta = {
  title: 'Reversi/Cell',
  component: Cell,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'select' },
      options: [0, 1, 2],
    },
    isValidMove: {
      control: { type: 'boolean' },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '50px', height: '50px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Cell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    value: 0,
    row: 0,
    col: 0,
    isValidMove: false,
    onClick: (row, col) => console.log(`Cell clicked: ${row}, ${col}`),
  },
};

export const Black: Story = {
  args: {
    value: 1,
    row: 0,
    col: 0,
    isValidMove: false,
    onClick: (row, col) => console.log(`Cell clicked: ${row}, ${col}`),
  },
};

export const White: Story = {
  args: {
    value: 2,
    row: 0,
    col: 0,
    isValidMove: false,
    onClick: (row, col) => console.log(`Cell clicked: ${row}, ${col}`),
  },
};

export const ValidMove: Story = {
  args: {
    value: 0,
    row: 0,
    col: 0,
    isValidMove: true,
    onClick: (row, col) => console.log(`Cell clicked: ${row}, ${col}`),
  },
};