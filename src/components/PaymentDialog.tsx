import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { CreditCard, Lock, Check } from 'lucide-react';
import { useToast } from './ui/toast';

interface PaymentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  providerName: string;
  serviceType: string;
  amount?: number;
}

export function PaymentDialog({ isOpen, onClose, providerName, serviceType, amount = 150 }: PaymentDialogProps) {
  const [step, setStep] = useState<'input' | 'processing' | 'success'>('input');
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    amount: amount.toString()
  });
  const { addToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.cardNumber || !formData.cardName || !formData.expiryDate || !formData.cvv) {
      addToast('Please fill in all payment details', 'error');
      return;
    }

    // Simulate payment processing
    setStep('processing');
    
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        addToast('Payment successful!', 'success');
        onClose();
        setStep('input');
        setFormData({
          cardNumber: '',
          cardName: '',
          expiryDate: '',
          cvv: '',
          amount: amount.toString()
        });
      }, 2000);
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.length <= 19) {
      setFormData({ ...formData, cardNumber: formatted });
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    setFormData({ ...formData, expiryDate: value });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#4FC3F7]" />
            Payment
          </DialogTitle>
          <DialogDescription>
            Securely pay for your service booking
          </DialogDescription>
        </DialogHeader>

        {step === 'input' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Card className="p-4 bg-gradient-to-br from-[#4FC3F7] to-[#3DAED8] text-white">
              <div className="space-y-2">
                <p className="text-sm opacity-90">Paying to</p>
                <p className="font-semibold">{providerName}</p>
                <p className="text-sm">{serviceType}</p>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-2xl font-bold">EGP {formData.amount}</p>
                </div>
              </div>
            </Card>

            <div>
              <label className="block text-sm mb-2">Card Number</label>
              <Input
                type="text"
                placeholder="1234 5678 9012 3456"
                value={formData.cardNumber}
                onChange={handleCardNumberChange}
                maxLength={19}
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Cardholder Name</label>
              <Input
                type="text"
                placeholder="JOHN DOE"
                value={formData.cardName}
                onChange={(e) => setFormData({ ...formData, cardName: e.target.value.toUpperCase() })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">Expiry Date</label>
                <Input
                  type="text"
                  placeholder="MM/YY"
                  value={formData.expiryDate}
                  onChange={handleExpiryChange}
                  maxLength={5}
                  required
                />
              </div>
              <div>
                <label className="block text-sm mb-2">CVV</label>
                <Input
                  type="text"
                  placeholder="123"
                  value={formData.cvv}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 3) {
                      setFormData({ ...formData, cvv: value });
                    }
                  }}
                  maxLength={3}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Payment Amount (EGP)</label>
              <Input
                type="number"
                placeholder="150"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                min="1"
                required
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2">
              <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="font-semibold mb-1">Secure Payment</p>
                <p className="text-xs text-blue-700">
                  Your payment information is encrypted and secure. We never store your card details.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-[#4FC3F7] hover:bg-[#0288D1] text-white"
              >
                Pay EGP {formData.amount}
              </Button>
            </div>
          </form>
        )}

        {step === 'processing' && (
          <div className="py-12 text-center">
            <div className="w-16 h-16 border-4 border-[#4FC3F7] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg mb-2">Processing Payment...</p>
            <p className="text-sm text-gray-500">Please wait while we process your payment securely</p>
          </div>
        )}

        {step === 'success' && (
          <div className="py-12 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <p className="text-xl mb-2">Payment Successful!</p>
            <p className="text-sm text-gray-500">Your payment has been processed successfully</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
