import type { Meta, StoryObj } from '@storybook/web-components';

import { html } from 'lit';

import './er-segmented-control';

const meta: Meta = {
  title: 'Components/ErSegmentedControl',
  component: 'er-segmented-control',
};

export default meta;
type Story = StoryObj;

export const SingleAndMultiSelect: Story = {
  render: () => html`
    <div
      style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start;"
    >
      <er-segmented-control value="week" label="Calendar view">
        <er-segment value="day" icon="today">Day</er-segment>
        <er-segment value="week" icon="date_range">Week</er-segment>
        <er-segment value="month" icon="calendar_month">Month</er-segment>
      </er-segmented-control>

      <er-segmented-control
        multiple
        .values=${['math', 'reading']}
        label="Subjects"
      >
        <er-segment value="math">Math</er-segment>
        <er-segment value="reading">Reading</er-segment>
        <er-segment value="science">Science</er-segment>
        <er-segment value="art" disabled>Art</er-segment>
      </er-segmented-control>

      <div style="width: 100%; max-width: 420px;">
        <er-segmented-control class="full" value="grid" label="Layout">
          <er-segment value="list" icon="view_list">List</er-segment>
          <er-segment value="grid" icon="grid_view">Grid</er-segment>
        </er-segmented-control>
      </div>
    </div>
  `,
};
