import DeviceCard from '../DeviceCard';

export default function DeviceCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <DeviceCard
        id="edge-01"
        name="Edge Device 01"
        status="online"
        cpu={45}
        memory={62}
        powerStatus="plugged"
        lastSync="2m ago"
        modelVersion="v2.1.0"
        onDeploy={() => console.log('Deploy to edge-01')}
      />
      <DeviceCard
        id="edge-02"
        name="Edge Device 02"
        status="deploying"
        cpu={78}
        memory={85}
        powerStatus="battery"
        lastSync="5s ago"
        modelVersion="v2.0.5"
        onDeploy={() => console.log('Deploy to edge-02')}
      />
      <DeviceCard
        id="edge-03"
        name="Edge Device 03"
        status="offline"
        cpu={0}
        memory={0}
        powerStatus="charging"
        lastSync="15m ago"
        modelVersion="v1.9.2"
        onDeploy={() => console.log('Deploy to edge-03')}
      />
    </div>
  );
}
