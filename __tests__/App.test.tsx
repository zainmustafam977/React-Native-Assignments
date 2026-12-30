/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

// Native modules that Jest cannot load directly.
jest.mock('react-native-screens', () => {
  const ReactActual = require('react');
  const { View } = require('react-native');
  const Screen = (props: Record<string, unknown>) =>
    ReactActual.createElement(View, props, props.children as React.ReactNode);
  const base: Record<string, unknown> = {
    enableScreens: jest.fn(),
    compatibilityFlags: {},
  };
  // Any other export native-stack/bottom-tabs ask for is a plain View.
  return new Proxy(base, {
    get: (target, prop) => (prop in target ? target[prop as string] : Screen),
  });
});

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('react-native-vector-icons/Ionicons', () => {
  const ReactActual = require('react');
  const { Text } = require('react-native');
  return (props: { name: string }) =>
    ReactActual.createElement(Text, props, props.name);
});

test('renders the Welcome screen correctly', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  const texts = renderer!.root
    .findAllByType('Text' as never)
    .map(node => node.props.children)
    .flat();
  expect(texts).toContain('Say hello to your new app');
  expect(texts).toContain('Log In');
  expect(texts).toContain('Sign Up');
  await ReactTestRenderer.act(() => {
    renderer!.unmount();
  });
});
