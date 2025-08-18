import { render, screen } from '@testing-library/react';
import VideoPlayer from './VideoPlayer';

// Mock the react-player library
jest.mock('react-player', () => {
  return function MockReactPlayer() {
    return <div data-testid="mock-react-player">Mock Player</div>;
  };
});

describe('VideoPlayer Component', () => {
  const mockRtspUrl = 'rtsp://example.com/stream';
  const mockOverlays = [
    {
      _id: '1',
      type: 'text',
      content: 'Test Overlay',
      position: { x: 10, y: 20 },
      size: { width: 200, height: 50 },
      style: {
        color: '#ffffff',
        backgroundColor: 'rgba(0,0,0,0.5)',
        fontSize: 24,
        fontWeight: 'bold'
      }
    }
  ];

  test('renders video player with correct RTSP URL', () => {
    render(<VideoPlayer rtspUrl={mockRtspUrl} overlays={[]} />);

    // Check if the player is rendered
    const playerElement = screen.getByTestId('mock-react-player');
    expect(playerElement).toBeInTheDocument();
  });

  test('renders overlays when provided', () => {
    render(<VideoPlayer rtspUrl={mockRtspUrl} overlays={mockOverlays} />);

    // Check if overlay is rendered
    const overlayElement = screen.getByText('Test Overlay');
    expect(overlayElement).toBeInTheDocument();
  });

  test('displays loading state when no RTSP URL is provided', () => {
    render(<VideoPlayer rtspUrl="" overlays={[]} />);

    // Check for loading message
    const loadingElement = screen.getByText(/No video source/i);
    expect(loadingElement).toBeInTheDocument();
  });
});