import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { X, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { ValidationMessage } from './ValidationMessage';
import { useApp } from '../context/AppContext';
import type { Device } from '../context/AppContext';

interface AddDeviceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddDeviceDialog({ open, onOpenChange }: AddDeviceDialogProps) {
  const { addDevice } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    brand: '',
    model: '',
    status: 'Working' as 'Working' | 'Needs Service' | 'Off',
    power: '',
    purchaseDate: '',
    warrantyExpiry: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const deviceTypes = [
    'TV',
    'Air Conditioner',
    'Washing Machine',
    'Refrigerator',
    'Microwave',
    'Dishwasher',
    'Oven',
    'Water Heater',
    'Other'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Device name is required';
    }
    if (!formData.type) {
      newErrors.type = 'Please select a device type';
    }
    if (!formData.brand.trim()) {
      newErrors.brand = 'Brand name is required';
    }
    if (!formData.model.trim()) {
      newErrors.model = 'Model number is required';
    }
    if (!formData.purchaseDate) {
      newErrors.purchaseDate = 'Purchase date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fill in all required fields', {
        description: 'Check the form for validation errors',
        duration: 3000
      });
      return;
    }

    const newDevice: Device = {
      id: Date.now().toString(),
      name: formData.name,
      type: formData.type,
      brand: formData.brand,
      model: formData.model,
      status: formData.status,
      power: formData.power,
      purchaseDate: formData.purchaseDate,
      warrantyExpiry: formData.warrantyExpiry,
      notes: formData.notes,
      createdAt: new Date().toISOString()
    };

    addDevice(newDevice);
    toast.success('Device added successfully!', {
      description: `${formData.name} has been added to your devices`,
      duration: 3000
    });
    
    // Reset form
    setFormData({
      name: '',
      type: '',
      brand: '',
      model: '',
      status: 'Working',
      power: '',
      purchaseDate: '',
      warrantyExpiry: '',
      notes: ''
    });
    setErrors({});
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl">Add New Device</DialogTitle>
            <button
              onClick={() => onOpenChange(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <DialogDescription className="text-sm text-gray-600">Add your home devices to monitor status and schedule maintenance.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {Object.keys(errors).length > 0 && (
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-start gap-3">
              <div className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold">✕</span>
              </div>
              <div>
                <p className="font-medium text-red-800">Please fill in all required fields</p>
                <p className="text-sm text-gray-600 mt-1">Check the form for validation errors</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Device Name *</Label>
              <Input
                id="name"
                placeholder="e.g. Living Room AC"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
              />
              <ValidationMessage message={errors.name} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Device Type *</Label>
              <Select 
                value={formData.type} 
                onValueChange={(value) => {
                  setFormData({ ...formData, type: value });
                  if (errors.type) setErrors({ ...errors, type: '' });
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {deviceTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <ValidationMessage message={errors.type} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand">Brand *</Label>
              <Input
                id="brand"
                placeholder="e.g. Samsung, LG, Haier"
                value={formData.brand}
                onChange={(e) => {
                  setFormData({ ...formData, brand: e.target.value });
                  if (errors.brand) setErrors({ ...errors, brand: '' });
                }}
              />
              <ValidationMessage message={errors.brand} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="model">Model *</Label>
              <Input
                id="model"
                placeholder="e.g. AR12TXH04ASNEU"
                value={formData.model}
                onChange={(e) => {
                  setFormData({ ...formData, model: e.target.value });
                  if (errors.model) setErrors({ ...errors, model: '' });
                }}
              />
              <ValidationMessage message={errors.model} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Current Status</Label>
              <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Working">Working</SelectItem>
                  <SelectItem value="Needs Service">Needs Service</SelectItem>
                  <SelectItem value="Off">Off</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="power">Power Consumption (Watts)</Label>
              <Input
                id="power"
                placeholder="e.g. 1500"
                value={formData.power}
                onChange={(e) => setFormData({ ...formData, power: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="purchaseDate">Purchase Date *</Label>
              <Input
                id="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => {
                  setFormData({ ...formData, purchaseDate: e.target.value });
                  if (errors.purchaseDate) setErrors({ ...errors, purchaseDate: '' });
                }}
              />
              <ValidationMessage message={errors.purchaseDate} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="warrantyExpiry">Warranty Expiry</Label>
              <Input
                id="warrantyExpiry"
                type="date"
                value={formData.warrantyExpiry}
                onChange={(e) => setFormData({ ...formData, warrantyExpiry: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Additional information about the device..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
            >
              Add Device
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}