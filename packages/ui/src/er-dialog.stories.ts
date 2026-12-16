import type { Meta, StoryObj } from '@storybook/web-components';

import { html } from 'lit';

import './er-button';
import './er-dialog';
import './er-header';

const meta: Meta = {
  title: 'Components/ErDialog',
  component: 'er-dialog',
  argTypes: {
    open: { control: 'boolean' },
    noAutoClose: { control: 'boolean' },
    size: {
      control: 'select',
      options: ['', 'small', 'large', 'full'],
    },
  },
  args: {
    open: false,
    noAutoClose: false,
    size: '',
  },
};

export default meta;
type Story = StoryObj;

export const Interactive: Story = {
  render: (args: any) => {
    const openDialog = (evt: Event) => {
      const host = (evt.currentTarget as HTMLElement).parentElement;
      const dialog = host?.querySelector('er-dialog');
      dialog?.show();
    };
    const closeDialog = (evt: Event) => {
      const dialog = (evt.currentTarget as HTMLElement).closest('er-dialog');
      dialog?.close();
    };

    return html`
      <div>
        <er-button
          class="primary themePrimary"
          icon="open_in_new"
          label="Open Dialog"
          @click=${openDialog}
        ></er-button>
        <er-dialog
          class=${args.size || ''}
          ?open=${args.open}
          ?no-auto-close=${args.noAutoClose}
          label="Confirm changes"
        >
          <er-h3 slot="header">Save Workspace Changes?</er-h3>
          <p style="margin: 0;">
            Your updates will be applied immediately. Press Escape or click the
            backdrop to dismiss unless <code>no-auto-close</code> is enabled.
          </p>
          <er-button
            slot="actions"
            class="secondary themeSurface"
            label="Cancel"
            @click=${closeDialog}
          ></er-button>
          <er-button
            slot="actions"
            class="primary themePrimary"
            icon="check"
            label="Save Changes"
            @click=${closeDialog}
          ></er-button>
        </er-dialog>
      </div>
    `;
  },
};
