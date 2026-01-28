import React, { useState } from 'react';
import { X, ChevronDown, User, CreditCard, Truck, Copy } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';

interface CreateCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateCustomerModal: React.FC<CreateCustomerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'info' | 'billing' | 'shipping'>('info');

  // Helper to render tab buttons
  const TabButton = ({ id, label, icon: Icon }: { id: typeof activeTab; label: string; icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-all duration-200 border-b-2 
        ${activeTab === id 
          ? 'border-brand-600 text-brand-700 bg-brand-50/50' 
          : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
        }
      `}
    >
      <Icon className={`h-4 w-4 ${activeTab === id ? 'text-brand-600' : 'text-slate-400'}`} />
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 p-4">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
           <div>
             <h2 className="text-lg font-bold text-slate-900">Create New Customer</h2>
             <p className="text-xs text-slate-500 mt-0.5">Fill in the details to add a new customer to your workspace.</p>
           </div>
           <button 
             onClick={onClose} 
             className="text-slate-400 hover:text-slate-600 transition-colors rounded-full p-2 hover:bg-slate-100"
           >
             <X className="h-5 w-5" />
           </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-slate-50/30">
           <div className="p-6">
              
               {/* Mandatory Info Section - Highlighted */}
               <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm mb-6">
                  <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 bg-brand-500 rounded-full"></span>
                    Mandatory Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-1.5">
                        <Label htmlFor="customer-name">Customer Name / Company <span className="text-red-500">*</span></Label>
                        <Input id="customer-name" placeholder="e.g. Acme Corporation" className="focus-visible:ring-brand-500 bg-slate-50/50" autoFocus />
                     </div>
                     <div className="space-y-1.5">
                        <Label htmlFor="customer-phone">Phone Number <span className="text-red-500">*</span></Label>
                        <Input id="customer-phone" placeholder="e.g. +1 (555) 000-0000" className="focus-visible:ring-brand-500 bg-slate-50/50" />
                     </div>
                  </div>
               </div>

               {/* Tabs Container */}
               <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                   {/* Tabs Navigation */}
                   <div className="flex border-b border-slate-100">
                      <TabButton id="info" label="Customer Info" icon={User} />
                      <TabButton id="billing" label="Billing Address" icon={CreditCard} />
                      <TabButton id="shipping" label="Shipping Address" icon={Truck} />
                   </div>

                   {/* Tab Content */}
                   <div className="p-6 min-h-[300px]">
                      
                      {/* Customer Information Tab */}
                      {activeTab === 'info' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-left-2 duration-300">
                           <div className="space-y-1.5">
                              <Label htmlFor="email">Email Address</Label>
                              <Input id="email" type="email" placeholder="name@company.com" />
                           </div>
                           <div className="space-y-1.5">
                              <Label htmlFor="tax-number">Tax ID / VAT Number</Label>
                              <Input id="tax-number" placeholder="e.g. US-123456789" />
                           </div>
                           <div className="space-y-1.5 md:col-span-2">
                              <Label htmlFor="parent-company">Parent Company</Label>
                              <div className="relative">
                                <select 
                                  id="parent-company" 
                                  className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50 appearance-none"
                                >
                                  <option value="">Select Parent Company (Optional)</option>
                                  <option value="acme">Acme Corp</option>
                                  <option value="globex">Globex Corporation</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                              </div>
                           </div>
                        </div>
                      )}

                      {/* Billing Address Tab */}
                      {activeTab === 'billing' && (
                         <div className="space-y-5 animate-in slide-in-from-right-2 duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                               <div className="space-y-1.5">
                                  <Label htmlFor="billing-attention">Attention To</Label>
                                  <Input id="billing-attention" placeholder="Contact Person" />
                               </div>
                               <div className="space-y-1.5">
                                  <Label htmlFor="billing-phone">Contact Phone</Label>
                                  <Input id="billing-phone" placeholder="Phone number" />
                               </div>
                            </div>
                            
                            <div className="space-y-1.5">
                               <Label htmlFor="billing-address">Street Address</Label>
                               <textarea 
                                 id="billing-address" 
                                 className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50 resize-y"
                                 placeholder="Street address, P.O. box, apartment, suite, unit, etc."
                               />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                               <div className="space-y-1.5 col-span-2 md:col-span-1">
                                  <Label htmlFor="billing-city">City</Label>
                                  <Input id="billing-city" placeholder="City" />
                               </div>
                               <div className="space-y-1.5 col-span-2 md:col-span-1">
                                  <Label htmlFor="billing-state">State/Province</Label>
                                  <Input id="billing-state" placeholder="State" />
                               </div>
                               <div className="space-y-1.5 col-span-2 md:col-span-1">
                                  <Label htmlFor="billing-zip">Zip/Postal Code</Label>
                                  <Input id="billing-zip" placeholder="Zip" />
                               </div>
                               <div className="space-y-1.5 col-span-2 md:col-span-1">
                                  <Label htmlFor="billing-country">Country</Label>
                                  <div className="relative">
                                    <select 
                                      id="billing-country" 
                                      className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50 appearance-none"
                                    >
                                      <option value="">Country</option>
                                      <option value="US">USA</option>
                                      <option value="UK">UK</option>
                                      <option value="CA">Canada</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                                  </div>
                               </div>
                            </div>
                         </div>
                      )}

                      {/* Shipping Address Tab */}
                      {activeTab === 'shipping' && (
                         <div className="space-y-5 animate-in slide-in-from-right-2 duration-300">
                            <div className="flex items-center justify-end">
                               <label className="flex items-center gap-2 cursor-pointer group">
                                  <div className="relative flex items-center">
                                      <input type="checkbox" className="peer h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer transition-all" />
                                  </div>
                                  <span className="text-sm font-medium text-slate-600 group-hover:text-brand-600 transition-colors flex items-center gap-1">
                                    <Copy className="h-3 w-3" /> Same as Billing Address
                                  </span>
                               </label>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                               <div className="space-y-1.5">
                                  <Label htmlFor="shipping-attention">Attention To</Label>
                                  <Input id="shipping-attention" placeholder="Contact Person" />
                               </div>
                               <div className="space-y-1.5">
                                  <Label htmlFor="shipping-phone">Contact Phone</Label>
                                  <Input id="shipping-phone" placeholder="Phone number" />
                               </div>
                            </div>
                            
                            <div className="space-y-1.5">
                               <Label htmlFor="shipping-address">Street Address</Label>
                               <textarea 
                                 id="shipping-address" 
                                 className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50 resize-y"
                                 placeholder="Street address, P.O. box, apartment, suite, unit, etc."
                               />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                               <div className="space-y-1.5 col-span-2 md:col-span-1">
                                  <Label htmlFor="shipping-city">City</Label>
                                  <Input id="shipping-city" placeholder="City" />
                               </div>
                               <div className="space-y-1.5 col-span-2 md:col-span-1">
                                  <Label htmlFor="shipping-state">State/Province</Label>
                                  <Input id="shipping-state" placeholder="State" />
                               </div>
                               <div className="space-y-1.5 col-span-2 md:col-span-1">
                                  <Label htmlFor="shipping-zip">Zip/Postal Code</Label>
                                  <Input id="shipping-zip" placeholder="Zip" />
                               </div>
                               <div className="space-y-1.5 col-span-2 md:col-span-1">
                                  <Label htmlFor="shipping-country">Country</Label>
                                  <div className="relative">
                                    <select 
                                      id="shipping-country" 
                                      className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50 appearance-none"
                                    >
                                      <option value="">Country</option>
                                      <option value="US">USA</option>
                                      <option value="UK">UK</option>
                                      <option value="CA">Canada</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                                  </div>
                               </div>
                            </div>
                         </div>
                      )}
                   </div>
               </div>
           </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-100 flex justify-end gap-3 shrink-0 rounded-b-xl">
           <Button variant="ghost" onClick={onClose} className="text-slate-500 hover:text-slate-900 hover:bg-slate-100 font-medium">Cancel</Button>
           <Button className="bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-500/20 px-8">Create Customer</Button>
        </div>
      </div>
    </div>
  );
};