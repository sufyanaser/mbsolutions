import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import messages from '@/locales/en.json';
import { BaseTemplate } from './BaseTemplate';

const IntlDecorator = (Story: React.ComponentType) => (
  <NextIntlClientProvider locale="en" messages={messages}>
    <Story />
  </NextIntlClientProvider>
);

const meta = {
  title: 'Example/BaseTemplate',
  component: BaseTemplate,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [IntlDecorator],
} satisfies Meta<typeof BaseTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BaseWithReactComponent: Story = {
  args: {
    children: <div>Children node</div>,
    leftNav: (
      <>
        <li>link 1</li>
        <li>link 2</li>
        <li>link 3</li>
      </>
    ),
  },
};
