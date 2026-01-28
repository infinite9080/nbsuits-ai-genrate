import React from 'react';
import { Button } from './ui/Button';
import { ChevronLeft, FileText } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export const TermsOfService: React.FC<Props> = ({ onBack }) => {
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
           <FileText className="h-6 w-6 text-brand-600" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Terms of Service</h1>
      </div>

      <div className="prose prose-slate prose-sm overflow-y-auto pr-4 max-h-[60vh] custom-scrollbar text-slate-600">
        <p className="font-medium text-slate-900">Last updated: October 24, 2024</p>
        
        <p>
          Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the nBuits ERP platform (the "Service") operated by ALOit Consultants ("us", "we", or "our").
        </p>

        <h3 className="text-lg font-semibold text-slate-900 mt-6 mb-2">1. Acceptance of Terms</h3>
        <p>
           By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.
        </p>

        <h3 className="text-lg font-semibold text-slate-900 mt-6 mb-2">2. Accounts</h3>
        <p>
           When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
        </p>

        <h3 className="text-lg font-semibold text-slate-900 mt-6 mb-2">3. Intellectual Property</h3>
        <p>
           The Service and its original content, features and functionality are and will remain the exclusive property of ALOit Consultants and its licensors.
        </p>

        <h3 className="text-lg font-semibold text-slate-900 mt-6 mb-2">4. Termination</h3>
        <p>
           We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
        </p>
        
        <div className="h-8"></div>
      </div>
    </div>
  );
};