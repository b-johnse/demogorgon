import * as React from 'react';
import { render } from '@testing-library/react-native';

import App from './App';

test('renders dashboard correctly', () => {
  const { getByText } = render(<App />);
  expect(getByText('Dashboard')).toBeTruthy();
  expect(getByText('Steps')).toBeTruthy();
});
