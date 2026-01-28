import React from 'react';
import { Button } from './ui/Button';
import { ChevronLeft, Shield } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export const PrivacyPolicy: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="w-full max-w-[480px] mx-auto flex flex-col animate-in fade-in slide-in-from-right-8 duration-300">
      <div className="mb-2">
        <Button variant="ghost" size="sm" onClick={onBack} className="pl-0 text-slate-500 hover:text-brand-700">
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to Login
        </Button>
      </div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-emerald-100 rounded-lg">
           <Shield className="h-6 w-6 text-brand-600" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Privacy Policy</h1>
      </div>

      <div className="prose prose-slate prose-sm overflow-y-auto pr-4 max-h-[60vh] custom-scrollbar text-slate-600">
        <p className="font-medium text-slate-900">Last updated: October 24, 2024</p>
        
        <p>
          At ALOit Consultants ("we", "our", or "us"), we respect your privacy and are committed to protecting it through our compliance with this policy.
        </p>

        <h3 className="text-lg font-semibold text-slate-900 mt-6 mb-2">1. Information We Collect</h3>
        <p>We collect several types of information from and about users of our Website, including information:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>By which you may be personally identified, such as name, postal address, e-mail address, telephone number ("personal information");</li>
          <li>About your internet connection, the equipment you use to access our Website, and usage details.</li>
        </ul>

        <h3 className="text-lg font-semibold text-slate-900 mt-6 mb-2">2. How We Use Your Information</h3>
        <p>We use information that we collect about you or that you provide to us, including any personal information:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>To present our Website and its contents to you.</li>
          <li>To provide you with information, products, or services that you request from us.</li>
          <li>To fulfill any other purpose for which you provide it.</li>
        </ul>

        <h3 className="text-lg font-semibold text-slate-900 mt-6 mb-2">3. Data Security</h3>
        <p>
          We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure. All information you provide to us is stored on our secure servers behind firewalls.
        </p>
        
        <div className="h-8"></div>
      </div>
    </div>
  );
};