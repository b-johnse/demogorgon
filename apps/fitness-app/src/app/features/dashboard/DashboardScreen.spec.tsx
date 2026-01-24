import React from 'react';
import { render } from '@testing-library/react-native';
import DashboardScreen from './DashboardScreen';

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

describe('DashboardScreen', () => {
  it('renders correctly', () => {
    const { getByText } = render(<DashboardScreen />);
    expect(getByText('Dashboard')).toBeTruthy();
  });

  it('displays daily metrics', () => {
    const { getByText } = render(<DashboardScreen />);
    expect(getByText('Steps')).toBeTruthy();
    expect(getByText('Calories')).toBeTruthy();
    expect(getByText('Distance')).toBeTruthy();
  });

  it('displays recent workouts', () => {
    const { getByText } = render(<DashboardScreen />);
    expect(getByText('Recent Workouts')).toBeTruthy();
    expect(getByText('Morning Run')).toBeTruthy();
    expect(getByText('Evening Walk')).toBeTruthy();
  });
});
