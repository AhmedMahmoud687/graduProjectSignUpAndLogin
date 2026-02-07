import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Calendar, Clock, User, Briefcase, MessageSquare, ArrowLeft, AlertCircle, Bell, Trash2 } from 'lucide-react';
import { useToast } from '../components/ui/toast';
import { ValidationMessage } from '../components/ValidationMessage';
import { useApp } from '../context/AppContext';

export function SetReminderPage() {
  const { reminders, addReminder, deleteReminder } = useApp();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    serviceType: '',
    date: '',
    time: '',
    notes: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset errors
    setErrors({});
    
    // Validate
    const newErrors: Record<string, string> = {};
    
    if (!formData.serviceType) {
      newErrors.serviceType = 'Please select a service type';
    }
    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }
    if (!formData.time) {
      newErrors.time = 'Please select a time';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const reminder = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString()
    };

    addReminder(reminder);
    addToast('Reminder set successfully!', 'success');
    setFormData({ serviceType: '', date: '', time: '', notes: '' });
  };

  const handleDelete = (id: string) => {
    deleteReminder(id);
    addToast('Reminder deleted', 'success');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <div className="bg-[#4FC3F7] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-10 h-10" />
            <h1 className="text-4xl">Set a Reminder</h1>
          </div>
          <p className="text-lg opacity-90">Never miss your home service appointments</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Reminder Form */}
          <Card className="p-6">
            <h2 className="text-2xl mb-6">Create New Reminder</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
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

              <div>
                <label className="block mb-2">Service Type *</label>
                <Select
                  value={formData.serviceType}
                  onValueChange={(value) => {
                    setFormData({ ...formData, serviceType: value });
                    if (errors.serviceType) setErrors({ ...errors, serviceType: '' });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Electrician">Electrical Work</SelectItem>
                    <SelectItem value="Plumber">Plumbing Work</SelectItem>
                    <SelectItem value="Cleaning">House Cleaning</SelectItem>
                    <SelectItem value="Garden">Garden Work</SelectItem>
                    <SelectItem value="Painting">Interior Painting</SelectItem>
                    <SelectItem value="AC Repair">AC Repair</SelectItem>
                    <SelectItem value="Washing Machine Repair">Washing Machine Repair</SelectItem>
                    <SelectItem value="Pest Control">Pest Control</SelectItem>
                  </SelectContent>
                </Select>
                <ValidationMessage message={errors.serviceType} />
              </div>

              <div>
                <label className="block mb-2">Date *</label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => {
                    setFormData({ ...formData, date: e.target.value });
                    if (errors.date) setErrors({ ...errors, date: '' });
                  }}
                  min={new Date().toISOString().split('T')[0]}
                />
                <ValidationMessage message={errors.date} />
              </div>

              <div>
                <label className="block mb-2">Time *</label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => {
                    setFormData({ ...formData, time: e.target.value });
                    if (errors.time) setErrors({ ...errors, time: '' });
                  }}
                />
                <ValidationMessage message={errors.time} />
              </div>

              <div>
                <label className="block mb-2">Notes (Optional)</label>
                <Textarea
                  placeholder="Additional details..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <Button type="submit" className="w-full bg-[#4FC3F7] hover:bg-[#3DAED8] text-white">
                <Bell className="w-4 h-4 mr-2" />
                Set Reminder
              </Button>
            </form>
          </Card>

          {/* Reminders List */}
          <div>
            <Card className="p-6">
              <h2 className="text-2xl mb-6">Upcoming Reminders</h2>
              
              {reminders.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">No reminders set yet</p>
                  <p className="text-sm text-gray-400 mt-2">Create your first reminder to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reminders
                    .sort((a, b) => new Date(a.date + ' ' + a.time).getTime() - new Date(b.date + ' ' + b.time).getTime())
                    .map((reminder) => {
                      const reminderDate = new Date(reminder.date + ' ' + reminder.time);
                      const isPast = reminderDate < new Date();
                      
                      return (
                        <Card key={reminder.id} className={`p-4 ${isPast ? 'opacity-60' : ''}`}>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Bell className="w-5 h-5 text-[#4FC3F7]" />
                                <h3 className="text-lg">{reminder.serviceType}</h3>
                              </div>
                              <div className="space-y-1 text-sm text-gray-600">
                                <p className="flex items-center gap-2">
                                  <Calendar className="w-4 h-4" />
                                  {new Date(reminder.date).toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                  })}
                                </p>
                                <p className="ml-6">
                                  Time: {reminder.time}
                                </p>
                                {reminder.notes && (
                                  <p className="ml-6 text-gray-500 italic">
                                    {reminder.notes}
                                  </p>
                                )}
                              </div>
                              {isPast && (
                                <p className="text-xs text-red-500 mt-2">Past due</p>
                              )}
                            </div>
                            
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(reminder.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </Card>
                      );
                    })}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}