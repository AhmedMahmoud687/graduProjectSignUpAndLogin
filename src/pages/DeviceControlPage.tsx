import { useNavigate, useParams } from 'react-router';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, Power, Zap, Clock, Activity, BarChart3, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';

interface ActivityLogEntry {
  time: string;
  action: string;
}

export function DeviceControlPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { devices } = useApp();
  
  const device = devices.find(d => d.id === id);
  
  const [isPowerOn, setIsPowerOn] = useState(true);
  const [selectedProgram, setSelectedProgram] = useState('Cotton');
  const [energyUsage, setEnergyUsage] = useState(100);
  const [lastSync, setLastSync] = useState(new Date());
  const [activityLog, setActivityLog] = useState<ActivityLogEntry[]>([
    { time: '08:39 PM', action: 'Device powered ON' },
    { time: '08:37 PM', action: 'Connected to device' }
  ]);

  // Update last sync every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLastSync(new Date());
      // Simulate energy usage variation
      setEnergyUsage(prev => Math.max(50, Math.min(150, prev + (Math.random() - 0.5) * 10)));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handlePowerToggle = () => {
    const newState = !isPowerOn;
    setIsPowerOn(newState);
    
    const time = new Date().toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
    
    setActivityLog(prev => [
      { time, action: `Device powered ${newState ? 'ON' : 'OFF'}` },
      ...prev
    ]);
    
    toast.success(`Device ${newState ? 'turned on' : 'turned off'}`);
  };

  const handleProgramChange = (program: string) => {
    setSelectedProgram(program);
    
    const time = new Date().toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
    
    setActivityLog(prev => [
      { time, action: `Mode changed to ${program.toLowerCase()}` },
      ...prev
    ]);
    
    toast.success(`Program changed to ${program}`);
  };

  if (!device) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-4">
        <Card className="p-8 text-center">
          <p className="text-gray-600 mb-4">Device not found</p>
          <Button onClick={() => navigate('/dashboard')} className="bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white">
            Back to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  const washPrograms = ['Cotton', 'Synthetic', 'Delicate', 'Quick', 'Eco', 'Heavy'];
  const acModes = ['Cool', 'Heat', 'Dry', 'Fan', 'Auto', 'Eco'];
  const tvModes = ['Movie', 'Sports', 'Gaming', 'Standard', 'Eco', 'Vivid'];

  let programs = washPrograms;
  if (device.type === 'Air Conditioner') programs = acModes;
  else if (device.type === 'TV') programs = tvModes;
  else if (device.type === 'Washing Machine') programs = washPrograms;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#E8EDF2]">
      {/* Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dashboard?tab=mydevice')}
              className="hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-xl md:text-2xl">SmartFIX</h1>
              <p className="text-sm text-gray-600">{device.name} Control Panel</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Power Control */}
            <Card className="p-6 bg-white shadow-lg animate-fade-in-up">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Power className="w-5 h-5 text-gray-700" />
                  <h3 className="text-lg">Power Control</h3>
                </div>
                <button
                  onClick={handlePowerToggle}
                  className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${
                    isPowerOn ? 'bg-[#4FC3F7]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                      isPowerOn ? 'translate-x-8' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className={`p-8 rounded-2xl flex flex-col items-center justify-center transition-all duration-500 ${
                isPowerOn 
                  ? 'bg-gradient-to-br from-green-400 to-green-600' 
                  : 'bg-gradient-to-br from-gray-400 to-gray-600'
              }`}>
                <Power className="w-20 h-20 text-white mb-4" />
                <p className="text-2xl text-white">
                  Device is {isPowerOn ? 'ON' : 'OFF'}
                </p>
              </div>
            </Card>

            {/* Programs / Modes */}
            {(device.type === 'Washing Machine' || device.type === 'Air Conditioner' || device.type === 'TV') && (
              <Card className="p-6 bg-white shadow-lg animate-fade-in-up animate-delay-100">
                <div className="flex items-center gap-2 mb-6">
                  <Settings className="w-5 h-5 text-gray-700" />
                  <h3 className="text-lg">
                    {device.type === 'Washing Machine' ? 'Wash Programs' : 'Modes'}
                  </h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {programs.map((program) => (
                    <button
                      key={program}
                      onClick={() => handleProgramChange(program)}
                      disabled={!isPowerOn}
                      className={`p-4 rounded-lg border-2 transition-all hover:scale-[1.02] ${
                        selectedProgram === program
                          ? 'border-[#4FC3F7] bg-[#4FC3F7]/10 text-[#4FC3F7]'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-[#4FC3F7]/50'
                      } ${!isPowerOn ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {program}
                    </button>
                  ))}
                </div>
              </Card>
            )}

            {/* Live Simulation Button */}
            <Card className="p-6 bg-gradient-to-r from-[#4FC3F7] to-[#0288D1] text-white shadow-lg animate-fade-in-up animate-delay-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg mb-2">Real-Time Simulation</h3>
                  <p className="text-sm opacity-90">
                    View live device parameters and monitoring data
                  </p>
                </div>
                <Button
                  onClick={() => navigate(`/device-simulation/${device.id}`)}
                  className="bg-white text-[#4FC3F7] hover:bg-gray-100"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Simulation
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Device Stats */}
            <Card className="p-6 bg-white shadow-lg animate-fade-in-up animate-delay-300">
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="w-5 h-5 text-gray-700" />
                <h3 className="text-lg">Device Stats</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm text-gray-700">Energy Usage</span>
                  </div>
                  <span className="font-medium">{Math.round(energyUsage)}W</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-gray-700">Last Sync</span>
                  </div>
                  <span className="font-medium text-sm">{formatTime(lastSync)}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-700">Status</span>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    isPowerOn ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'
                  }`}>
                    {isPowerOn ? 'Running' : 'Stopped'}
                  </span>
                </div>
              </div>
            </Card>

            {/* Activity Log */}
            <Card className="p-6 bg-white shadow-lg animate-fade-in-up animate-delay-400">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-gray-700" />
                <h3 className="text-lg">Activity Log</h3>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {activityLog.map((log, index) => (
                  <div key={index} className="flex items-start gap-3 text-sm p-2 hover:bg-gray-50 rounded">
                    <span className="text-gray-500 min-w-[70px]">{log.time}</span>
                    <span className="text-gray-700">{log.action}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Device Information */}
            <Card className="p-6 bg-white shadow-lg animate-fade-in-up animate-delay-500">
              <h3 className="text-lg mb-4">Device Information</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Brand</span>
                  <span className="font-medium">{device.brand}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Model</span>
                  <span className="font-medium">{device.model}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Serial</span>
                  <span className="font-medium">-</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Repairs</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Power</span>
                  <span className="font-medium">{device.power || 'N/A'} W</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Purchase Date</span>
                  <span className="font-medium">
                    {device.purchaseDate ? new Date(device.purchaseDate).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Warranty</span>
                  <span className="font-medium">
                    {device.warrantyExpiry ? new Date(device.warrantyExpiry).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}