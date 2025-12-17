import DeploymentTimeline from '../DeploymentTimeline';

export default function DeploymentTimelineExample() {
  const mockEvents = [
    {
      id: 'dep-001',
      modelVersion: 'v2.1.0',
      timestamp: '2 minutes ago',
      status: 'success' as const,
      devices: ['edge-01', 'edge-02', 'edge-04'],
      message: 'Successfully deployed to 3 devices'
    },
    {
      id: 'dep-002',
      modelVersion: 'v2.0.5',
      timestamp: '1 hour ago',
      status: 'success' as const,
      devices: ['edge-01', 'edge-03'],
      message: 'Partial deployment completed'
    },
    {
      id: 'dep-003',
      modelVersion: 'v2.0.4',
      timestamp: '3 hours ago',
      status: 'failed' as const,
      devices: ['edge-02'],
      message: 'Deployment failed: Connection timeout'
    },
    {
      id: 'dep-004',
      modelVersion: 'v1.9.2',
      timestamp: '1 day ago',
      status: 'success' as const,
      devices: ['edge-01', 'edge-02', 'edge-03', 'edge-04', 'edge-05'],
      message: 'Full fleet deployment'
    }
  ];

  return (
    <div className="p-6">
      <DeploymentTimeline 
        events={mockEvents}
        onRollback={(id) => console.log('Rollback to:', id)}
      />
    </div>
  );
}
