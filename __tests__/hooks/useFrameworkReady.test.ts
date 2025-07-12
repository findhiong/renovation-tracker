import { renderHook } from '@testing-library/react-native';
import { useFrameworkReady } from '../../hooks/useFrameworkReady';

describe('useFrameworkReady', () => {
  it('should call window.frameworkReady when available', () => {
    // Mock window.frameworkReady
    const mockFrameworkReady = jest.fn();
    global.window = { frameworkReady: mockFrameworkReady } as any;

    // Render the hook
    renderHook(() => useFrameworkReady());

    // Verify the function was called
    expect(mockFrameworkReady).toHaveBeenCalled();
  });
});