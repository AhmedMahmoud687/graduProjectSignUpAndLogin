import { useNavigate, useParams } from 'react-router';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, Power, Thermometer, Wind, Droplets, Zap, Clock, Activity, Tv, Gauge, DoorOpen } from 'lucide-react';
import { useState, useEffect } from 'react';

// Device simulation parameters
const deviceParameters = {
  "Washing Machine": {
    "Power Status": ["On", "Off"],
    "Water Temperature (°C)": [20, 90],
    "Water Level": ["Low", "Medium", "High"],
    "Spin Speed (RPM)": [400, 1400],
    "Cycle Duration (min)": [15, 120]
  },
  "Air Conditioner": {
    "Power Status": ["On", "Off"],
    "Mode": ["Cool", "Heat", "Dry", "Fan", "Auto"],
    "Temperature (°C)": [16, 30],
    "Fan Speed": ["Low", "Medium", "High", "Auto"],
    "Power Consumption (kWh)": [0.5, 2.5]
  },
  "Refrigerator": {
    "Power Status": ["On", "Off"],
    "Fridge Temp (°C)": [2, 8],
    "Freezer Temp (°C)": [-25, -10],
    "Cooling Level": [1, 5],
    "Door Status": ["Open", "Closed"]
  },
  "TV": {
    "Power Status": ["On", "Off"],
    "Volume Level": [0, 100],
    "Brightness": [0, 100],
    "Internet Connection": ["Connected", "Disconnected"]
  },
  "Microwave": {
    "Power Status": ["On", "Off"],
    "Power Level (100–1000W)": [1, 10],
    "Internal Temperature (°C)": [25, 200],
    "Timer Duration (sec)": [10, 1800]
  },
  "Water Heater": {
    "Power Status": ["On", "Off"],
    "Water Temperature (°C)": [30, 75],
    "Water Pressure (bar)": [1, 6],
    "Mode": ["Eco", "Fast", "Manual"]
  }
};

function randomInRange(min: number, max: number) {
  return (Math.random() * (max - min) + min).toFixed(1);
}

function getRandomValue(range: any): string | number {
  if (Array.isArray(range)) {
    if (typeof range[0] === "number") {
      return randomInRange(range[0], range[1]);
    } else {
      return range[Math.floor(Math.random() * range.length)];
    }
  }
  return range;
}

export function DeviceSimulationPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { devices } = useApp();
  
  const device = devices.find(d => d.id === id);

  // State for real-time simulation data
  const [simulationData, setSimulationData] = useState<Record<string, any>>({});

  // Initialize simulation data
  useEffect(() => {
    if (device) {
      const params = deviceParameters[device.type as keyof typeof deviceParameters];
      if (params) {
        const initialData: Record<string, any> = {};
        Object.keys(params).forEach(param => {
          initialData[param] = getRandomValue(params[param as keyof typeof params]);
        });
        setSimulationData(initialData);
      }
    }
  }, [device]);

  // Update simulation data every second
  useEffect(() => {
    const interval = setInterval(() => {
      if (device) {
        const params = deviceParameters[device.type as keyof typeof deviceParameters];
        if (params) {
          const newData: Record<string, any> = {};
          Object.keys(params).forEach(param => {
            newData[param] = getRandomValue(params[param as keyof typeof params]);
          });
          setSimulationData(newData);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [device]);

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

  const hasSimulation = deviceParameters[device.type as keyof typeof deviceParameters];

  const getIcon = (param: string) => {
    if (param.toLowerCase().includes('power')) return Power;
    if (param.toLowerCase().includes('temperature') || param.toLowerCase().includes('temp')) return Thermometer;
    if (param.toLowerCase().includes('fan') || param.toLowerCase().includes('speed') || param.toLowerCase().includes('mode')) return Wind;
    if (param.toLowerCase().includes('water') || param.toLowerCase().includes('level')) return Droplets;
    if (param.toLowerCase().includes('consumption') || param.toLowerCase().includes('pressure')) return Zap;
    if (param.toLowerCase().includes('timer') || param.toLowerCase().includes('duration') || param.toLowerCase().includes('cycle')) return Clock;
    if (param.toLowerCase().includes('volume') || param.toLowerCase().includes('brightness')) return Gauge;
    if (param.toLowerCase().includes('door')) return DoorOpen;
    if (param.toLowerCase().includes('internet') || param.toLowerCase().includes('connection')) return Tv;
    return Activity;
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
              onClick={() => navigate('/dashboard')}
              className="hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-xl md:text-2xl">Smart Home Devices - Real-Time Simulation</h1>
              <p className="text-sm text-gray-600">Live monitoring of {device.name}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
        {/* Main Simulation Card */}
        {hasSimulation ? (
          <Card className="p-6 md:p-8 bg-white shadow-lg border-0 animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
              <div className="p-3 bg-gradient-to-br from-[#4FC3F7] to-[#0288D1] rounded-lg shadow-md">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl text-[#0078D7]">{device.type}</h2>
                <p className="text-sm text-gray-600">{device.brand} {device.model}</p>
              </div>
            </div>

            <div className="space-y-3">
              {Object.keys(simulationData).map((param, index) => {
                const Icon = getIcon(param);
                const value = simulationData[param];
                const isPowerStatus = param === "Power Status";
                const isOnline = param === "Internet Connection" && value === "Connected";
                const isDoorOpen = param === "Door Status" && value === "Open";
                
                return (
                  <div
                    key={param}
                    className="flex items-center justify-between p-4 bg-white border-b border-dashed border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors duration-200"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#4FC3F7]" />
                      <span className="text-gray-700">{param}</span>
                    </div>
                    <span className={`font-medium ${
                      isPowerStatus ? (value === "On" ? 'text-green-600' : 'text-red-600') :
                      isOnline ? 'text-green-600' :
                      isDoorOpen ? 'text-orange-600' :
                      'text-gray-900'
                    }`}>
                      {value}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 mt-4 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Real-time monitoring active</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-600">Live</span>
                </div>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="p-6 md:p-8 bg-white shadow-lg animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-[#4FC3F7] to-[#0288D1] rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl text-[#4FC3F7]">{device.type}</h2>
                <p className="text-sm text-gray-600">{device.brand} {device.model}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Power className="w-5 h-5 text-[#4FC3F7]" />
                    <span className="text-gray-700">Status</span>
                  </div>
                  <span className="font-medium text-green-600">{device.status}</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-[#4FC3F7]" />
                    <span className="text-gray-700">Power</span>
                  </div>
                  <span className="font-medium text-gray-900">{device.power || 'N/A'} W</span>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> Detailed real-time simulation is available for: Washing Machine, Air Conditioner, Refrigerator, TV, Microwave, and Water Heater. 
                  Update your device type to see live monitoring data.
                </p>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Device monitoring</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <span>Connected</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Device Information */}
        <Card className="p-6 bg-white shadow-lg animate-fade-in-up animate-delay-100">
          <h3 className="text-lg mb-4 text-[#0078D7] border-b border-gray-200 pb-2">Device Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Type</p>
              <p className="font-medium">{device.type}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Brand</p>
              <p className="font-medium">{device.brand}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Model</p>
              <p className="font-medium">{device.model}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Power Consumption</p>
              <p className="font-medium">{device.power || 'N/A'} W</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Purchase Date</p>
              <p className="font-medium">
                {device.purchaseDate ? new Date(device.purchaseDate).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                }) : 'N/A'}
              </p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Warranty Expiry</p>
              <p className="font-medium">
                {device.warrantyExpiry ? new Date(device.warrantyExpiry).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                }) : 'N/A'}
              </p>
            </div>
            {device.notes && (
              <div className="md:col-span-2 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Notes</p>
                <p className="font-medium">{device.notes}</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}