import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Switch } from './ui/Switch';

interface CreateWorkspaceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateWorkspaceModal: React.FC<CreateWorkspaceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [isCustomDomainEnabled, setIsCustomDomainEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState<'domain' | 'subdomain'>('domain');
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 p-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 shrink-0">
           <h2 className="text-lg font-bold text-slate-900">Create New Workspace</h2>
           <button 
             onClick={onClose} 
             className="text-slate-400 hover:text-slate-600 transition-colors rounded-full p-1 hover:bg-slate-100"
           >
             <X className="h-5 w-5" />
           </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
           <div className="space-y-2">
              <Label htmlFor="ws-name">Name</Label>
              <Input 
                id="ws-name" 
                placeholder="Enter Workspace Name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
           </div>

           <div className="flex items-center justify-between">
              <Label htmlFor="custom-domain" className="font-medium text-slate-900 cursor-pointer" onClick={() => setIsCustomDomainEnabled(!isCustomDomainEnabled)}>Custom domain enable</Label>
              <Switch checked={isCustomDomainEnabled} onCheckedChange={setIsCustomDomainEnabled} />
           </div>

           {isCustomDomainEnabled && (
             <div className="space-y-4 animate-in slide-in-from-top-2 duration-200">
                <div className="grid grid-cols-2 p-1 bg-slate-100/80 rounded-lg border border-slate-100">
                   <button 
                     onClick={() => setActiveTab('domain')}
                     className={`text-sm font-medium py-1.5 rounded-md transition-all duration-200 ${
                       activeTab === 'domain' 
                         ? 'bg-white text-brand-600 shadow-sm ring-1 ring-slate-200' 
                         : 'text-slate-500 hover:text-slate-700'
                     }`}
                   >
                     Domain
                   </button>
                   <button 
                     onClick={() => setActiveTab('subdomain')}
                     className={`text-sm font-medium py-1.5 rounded-md transition-all duration-200 ${
                       activeTab === 'subdomain' 
                         ? 'bg-white text-brand-600 shadow-sm ring-1 ring-slate-200' 
                         : 'text-slate-500 hover:text-slate-700'
                     }`}
                   >
                     Sub Domain
                   </button>
                </div>

                <div className="space-y-2">
                   <Label htmlFor="domain-input">Custom Domain</Label>
                   <Input 
                     id="domain-input" 
                     placeholder={activeTab === 'domain' ? "xyz.com" : "sub.xyz.com"} 
                     value={domain}
                     onChange={(e) => setDomain(e.target.value)}
                   />
                   <p className="text-[11px] leading-tight text-red-500 font-medium">
                     Note : Before add Custom Domain, your domain A record is pointing to our server IP : app.nbsuits.com/
                   </p>
                </div>
             </div>
           )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 shrink-0">
           <Button variant="ghost" onClick={onClose} className="text-slate-500 hover:text-slate-900 hover:bg-slate-200/50 font-medium">Cancel</Button>
           <Button className="bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-500/20 px-6">Create</Button>
        </div>
      </div>
    </div>
  );
};