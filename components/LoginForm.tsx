import React, { useState } from 'react';
import { 
  ArrowRight, 
  ChevronLeft, 
  Eye, 
  EyeOff, 
  Globe, 
  Lock, 
  Mail, 
  CheckCircle2,
} from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { LoginStep, UserProfile } from '../types';

interface LoginFormProps {
  onLogin: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [step, setStep] = useState<LoginStep>(LoginStep.EMAIL);
  const [isLoading, setIsLoading] = useState(false);
  
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sign Up State
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupCompany, setSignupCompany] = useState('');

  // Mock User Data for the transition
  const mockUser: UserProfile = {
    email: email,
    name: "Tanzil Karim",
    avatarUrl: "https://picsum.photos/id/64/200/200"
  };

  // --- Handlers ---

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !email.includes('@')) {
      setError("Please enter a valid email address.");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(LoginStep.PASSWORD);
    }, 600);
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Trigger the parent login success handler
      onLogin();
    }, 1500);
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert("Account created! Please check your email for verification.");
      setStep(LoginStep.EMAIL); // Return to login
    }, 1500);
  };

  const goBack = () => {
    setError(null);
    setStep(LoginStep.EMAIL);
    setPassword('');
  };

  // --- View Components ---

  const renderHeader = () => {
    let title = "";
    let subtitle = "";

    switch (step) {
      case LoginStep.EMAIL:
        title = "Welcome back";
        subtitle = "Sign in to your account to continue to nBuits";
        break;
      case LoginStep.PASSWORD:
        title = "Enter your password";
        subtitle = "Securely access your ERP dashboard";
        break;
      case LoginStep.SIGN_UP:
        title = "Start your free trial";
        subtitle = "No credit card required. 14-day free trial.";
        break;
      case LoginStep.PRICING:
        title = "Choose your plan";
        subtitle = "Scale your business with our flexible pricing";
        break;
    }

    return (
      <div className="flex flex-col space-y-2 text-center animate-in fade-in slide-in-from-top-4 duration-500">
        <div className="flex justify-center mb-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setStep(LoginStep.EMAIL)}>
            <div className="h-10 w-10 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-500/30">
              A
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">ALOit</span>
          </div>
        </div>
        
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
    );
  };

  const renderFooterLinks = () => {
    // Hide footer links on Pricing/Signup pages to reduce clutter
    if (step === LoginStep.PRICING || step === LoginStep.SIGN_UP) {
       return (
        <div className="flex flex-col gap-4 pt-4 text-center">
             <div className="flex items-center justify-center gap-1">
                <span className="text-sm text-slate-500">Already have an account?</span>
                <button onClick={() => setStep(LoginStep.EMAIL)} className="text-sm font-medium text-brand-600 hover:underline">Sign in</button>
             </div>
        </div>
       )
    }

    return (
      <div className="flex flex-col gap-4 pt-4 text-center animate-in fade-in duration-700">
         <div className="flex items-center justify-center gap-6 text-sm text-slate-500">
            <button onClick={() => setStep(LoginStep.SIGN_UP)} className="hover:text-brand-600 transition-colors">Try for free</button>
            <button onClick={() => setStep(LoginStep.PRICING)} className="hover:text-brand-600 transition-colors">Buy license</button>
         </div>
         
         <div className="flex items-center justify-center gap-1">
             <Button variant="ghost" size="sm" className="h-8 text-xs text-slate-400 font-normal">
                <Globe className="mr-2 h-3 w-3" />
                English (US)
             </Button>
         </div>
      </div>
    );
  };

  // --- Render ---

  return (
    <div className="w-full max-w-[400px] mx-auto space-y-8">
      
      {renderHeader()}

      <div className="min-h-[300px]"> 
        {/* Step 1: Email */}
        {step === LoginStep.EMAIL && (
          <form onSubmit={handleEmailSubmit} className="space-y-4 animate-in fade-in slide-in-from-right-8 duration-300">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input 
                  id="email" 
                  placeholder="name@company.com" 
                  type="email" 
                  autoComplete="email"
                  autoFocus
                  className="pl-10 focus-visible:ring-brand-500"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={!!error}
                />
              </div>
              {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
            </div>
            
            <Button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-white" isLoading={isLoading}>
              Next
              {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </form>
        )}

        {/* Step 2: Password */}
        {step === LoginStep.PASSWORD && (
          <form onSubmit={handlePasswordSubmit} className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-300">
            
            {/* User Profile Summary */}
            <div className="flex items-center justify-between p-2 pr-4 border border-slate-200 rounded-full bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand-600 flex items-center justify-center text-white font-medium text-sm overflow-hidden">
                  {mockUser.avatarUrl ? (
                     <img src={mockUser.avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                  ) : (
                    mockUser.email.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-medium text-slate-900">{mockUser.name || "User"}</span>
                  <span className="text-xs text-slate-500 truncate max-w-[140px]">{mockUser.email}</span>
                </div>
              </div>
              <button 
                type="button" 
                onClick={goBack}
                className="text-xs font-medium text-brand-600 hover:text-brand-800 transition-colors"
              >
                Change
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                 <Label htmlFor="password">Password</Label>
                 <a href="#" className="text-xs font-medium text-brand-600 hover:underline">Forgot password?</a>
              </div>
             
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input 
                  id="password" 
                  type={showPassword ? "text" : "password"} 
                  className="pl-10 pr-10 focus-visible:ring-brand-500"
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                 <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full bg-brand-600 hover:bg-brand-500" isLoading={isLoading}>
              Sign in
            </Button>

            <Button 
              variant="ghost" 
              type="button" 
              onClick={goBack}
              className="w-full text-slate-500 hover:text-slate-900" 
              disabled={isLoading}
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to email
            </Button>
          </form>
        )}

        {/* Step 3: Sign Up */}
        {step === LoginStep.SIGN_UP && (
          <form onSubmit={handleSignUpSubmit} className="space-y-4 animate-in fade-in slide-in-from-right-8 duration-300">
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    className="focus-visible:ring-brand-500"
                  />
               </div>
               <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input 
                    id="company" 
                    placeholder="Acme Inc" 
                    value={signupCompany}
                    onChange={(e) => setSignupCompany(e.target.value)}
                    className="focus-visible:ring-brand-500"
                  />
               </div>
             </div>
             
             <div className="space-y-2">
                <Label htmlFor="signup-email">Work Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input 
                    id="signup-email" 
                    placeholder="name@company.com" 
                    type="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)} 
                    className="pl-10 focus-visible:ring-brand-500"
                  />
                </div>
             </div>

             <Button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 mt-2" isLoading={isLoading}>
                Create Account
             </Button>
             
             <p className="text-xs text-center text-slate-500 px-4">
               By clicking "Create Account", you agree to our <button type="button" className="underline hover:text-brand-600">Terms</button> and <button type="button" className="underline hover:text-brand-600">Privacy Policy</button>.
             </p>
          </form>
        )}

        {/* Step 4: Pricing */}
        {step === LoginStep.PRICING && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-8 duration-300">
             <div className="grid grid-cols-1 gap-4">
                {/* Standard Plan */}
                <div className="border border-slate-200 rounded-xl p-4 hover:border-brand-500 transition-colors cursor-pointer group relative overflow-hidden">
                   <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-slate-900">Professional</h3>
                        <p className="text-xs text-slate-500">For growing teams</p>
                      </div>
                      <div className="text-right">
                         <span className="text-lg font-bold text-slate-900">$29</span>
                         <span className="text-xs text-slate-500">/mo</span>
                      </div>
                   </div>
                   <ul className="text-xs text-slate-600 space-y-1.5 mb-3">
                     <li className="flex items-center"><CheckCircle2 className="h-3 w-3 text-brand-500 mr-2" /> 5 User Licenses</li>
                     <li className="flex items-center"><CheckCircle2 className="h-3 w-3 text-brand-500 mr-2" /> Advanced Analytics</li>
                   </ul>
                   <Button size="sm" variant="outline" className="w-full group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:border-brand-200">Select Plan</Button>
                </div>

                {/* Enterprise Plan */}
                <div className="border border-brand-200 bg-brand-50/50 rounded-xl p-4 relative overflow-hidden">
                   <div className="absolute top-0 right-0 bg-brand-500 text-white text-[10px] px-2 py-0.5 rounded-bl-lg font-medium">RECOMMENDED</div>
                   <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-slate-900">Enterprise</h3>
                        <p className="text-xs text-slate-500">For large organizations</p>
                      </div>
                      <div className="text-right">
                         <span className="text-lg font-bold text-slate-900">Custom</span>
                      </div>
                   </div>
                   <ul className="text-xs text-slate-600 space-y-1.5 mb-3">
                     <li className="flex items-center"><CheckCircle2 className="h-3 w-3 text-brand-500 mr-2" /> Unlimited Users</li>
                     <li className="flex items-center"><CheckCircle2 className="h-3 w-3 text-brand-500 mr-2" /> Dedicated Support</li>
                     <li className="flex items-center"><CheckCircle2 className="h-3 w-3 text-brand-500 mr-2" /> Custom Integrations</li>
                   </ul>
                   <Button size="sm" className="w-full bg-brand-600 hover:bg-brand-500">Contact Sales</Button>
                </div>
             </div>
             <Button variant="ghost" size="sm" onClick={goBack} className="w-full text-slate-400">
               <ChevronLeft className="mr-1 h-3 w-3" /> Back
             </Button>
          </div>
        )}
      </div>

      {renderFooterLinks()}
    </div>
  );
};