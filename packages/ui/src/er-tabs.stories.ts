import type { Meta, StoryObj } from '@storybook/web-components';

import { html } from 'lit';

import './er-tabs';

const meta: Meta = {
  title: 'Components/ErTabs',
  component: 'er-tabs',
};

export default meta;
type Story = StoryObj;

export const WithPanels: Story = {
  render: () => html`
    <er-tabs value="overview" label="Workspace sections">
      <er-tab value="overview" icon="dashboard">Overview</er-tab>
      <er-tab value="learners" icon="group">Learners</er-tab>
      <er-tab value="schedule" icon="calendar_month">Schedule</er-tab>
      <er-tab value="archived" icon="archive" disabled>Archived</er-tab>

      <er-tab-panel value="overview">
        <p style="margin: 0;">
          Overview panel content. Use Left/Right arrow keys, Home, or End to
          navigate tabs.
        </p>
      </er-tab-panel>
      <er-tab-panel value="learners">
        <p style="margin: 0;">Learners roster and progress summary.</p>
      </er-tab-panel>
      <er-tab-panel value="schedule">
        <p style="margin: 0;">
          Weekly studio schedule and upcoming milestones.
        </p>
      </er-tab-panel>
    </er-tabs>
  `,
};

export const FullWidthStandalone: Story = {
  render: () => html`
    <er-tabs class="full" value="all" label="Filter tabs">
      <er-tab value="all">All</er-tab>
      <er-tab value="active">Active</er-tab>
      <er-tab value="completed">Completed</er-tab>
    </er-tabs>
  `,
};
