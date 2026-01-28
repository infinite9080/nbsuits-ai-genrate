import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Search, 
  Menu, 
  LayoutDashboard, 
  CheckSquare, 
  Users, 
  Package, 
  ShoppingCart, 
  Briefcase, 
  Calculator, 
  CreditCard, 
  Settings, 
  LogOut,
  Plus,
  FileText,
  Truck,
  Building,
  Utensils,
  Headphones,
  Hotel,
  ChevronDown,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  UserPlus,
  PieChart,
  TrendingUp,
  Scale,
  Activity,
  Coins,
  FileBarChart,
  Landmark,
  Layers,
  Wrench,
  PlusCircle,
  FileClock,
  LayoutGrid,
  Globe,
  User,
  ChevronRight,
  BarChart3,
  Contact,
  BedDouble,
  Receipt,
  Container
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { CreateWorkspaceModal } from './CreateWorkspaceModal';
import { CreateCustomerModal } from './CreateCustomerModal';

interface DashboardProps {
  onLogout: () => void;
}

type DashboardType = 'overview' | 'project' | 'accounting' | 'hrm' | 'cargo' | 'pos' | 'crm' | 'hotel';

export const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState<'create' | 'reports' | null>(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isWorkspaceModalOpen, setIsWorkspaceModalOpen] = useState(false);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  
  // Dashboard Navigation State
  const [activeDashboard, setActiveDashboard] = useState<DashboardType>('overview');
  const [isDashboardMenuOpen, setIsDashboardMenuOpen] = useState(true);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        !target.closest('.header-dropdown-trigger') && 
        !target.closest('.header-dropdown-content') &&
        !target.closest('.profile-dropdown-trigger') &&
        !target.closest('.profile-dropdown-content')
      ) {
        setActiveMenu(null);
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = (menu: 'create' | 'reports') => {
    setActiveMenu(activeMenu === menu ? null : menu);
    setIsProfileMenuOpen(false);
  };

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
    setActiveMenu(null);
  };

  // --- Sidebar Components ---
  const SidebarItem = ({ icon: Icon, label, active = false, hasSub = false, onClick, className }: any) => (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors mb-1
      ${active 
        ? 'bg-brand-50 text-brand-700' 
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      } ${className}`}
    >
      <div className="flex items-center gap-3">
        <Icon className={`h-4 w-4 ${active ? 'text-brand-600' : 'text-slate-500'}`} />
        <span>{label}</span>
      </div>
      {hasSub && <ChevronDown className={`h-3 w-3 text-slate-400 transition-transform duration-200 ${active ? 'rotate-180 text-brand-600' : ''}`} />}
    </button>
  );

  const DashboardSubItem = ({ label, id, icon: Icon }: { label: string, id: DashboardType, icon?: any }) => (
    <button 
      onClick={() => setActiveDashboard(id)}
      className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-all relative group pl-9
        ${activeDashboard === id 
          ? 'text-brand-600 font-medium bg-brand-50/50 rounded-r-lg border-l-2 border-brand-600' 
          : 'text-slate-500 hover:text-slate-900 border-l-2 border-transparent hover:border-slate-300'
        }
      `}
    >
      <div className={`h-1.5 w-1.5 rounded-full transition-colors ${activeDashboard === id ? 'bg-brand-600 scale-110' : 'bg-slate-300 group-hover:bg-slate-400'}`}></div>
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50/50 flex">
      <CreateWorkspaceModal 
        isOpen={isWorkspaceModalOpen} 
        onClose={() => setIsWorkspaceModalOpen(false)} 
      />
      <CreateCustomerModal
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
      />
      
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-[60] lg:z-auto bg-white border-r border-slate-200 transition-all duration-300 flex flex-col
        ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full lg:w-0 lg:translate-x-0 overflow-hidden'}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <div className="h-8 w-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm mr-3">
            A
          </div>
          <span className="font-bold text-slate-900 text-lg tracking-tight">ALOit</span>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar">
          
          {/* Custom Dashboard Menu Group */}
          <div className="mb-4">
             <button 
                onClick={() => setIsDashboardMenuOpen(!isDashboardMenuOpen)}
                className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-all mb-1 shadow-sm
                  ${true ? 'bg-[#0ea5e9] text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}
                `}
             >
                <div className="flex items-center gap-3">
                   <LayoutDashboard className="h-4 w-4 text-white" />
                   <span>Dashboard</span>
                </div>
                <ChevronDown className={`h-3.5 w-3.5 text-white/80 transition-transform duration-200 ${isDashboardMenuOpen ? 'rotate-180' : ''}`} />
             </button>
             
             {/* Sub Menu */}
             <div className={`space-y-0.5 overflow-hidden transition-all duration-300 ${isDashboardMenuOpen ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                <DashboardSubItem id="overview" label="Overview" />
                <DashboardSubItem id="project" label="Project Dashboard" />
                <DashboardSubItem id="accounting" label="Accounting Dashboard" />
                <DashboardSubItem id="hrm" label="HRM Dashboard" />
                <DashboardSubItem id="cargo" label="Cargo Dashboard" />
                <DashboardSubItem id="pos" label="POS Dashboard" />
                <DashboardSubItem id="crm" label="CRM Dashboard" />
                <DashboardSubItem id="hotel" label="Hotel Dashboard" />
             </div>
          </div>

          <div className="mb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-6">Main</div>
          <SidebarItem icon={CheckSquare} label="Approvals" />
          <SidebarItem icon={Users} label="User Management" />
          
          <div className="mt-6 mb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Operations</div>
          <SidebarItem icon={Package} label="Inventory" />
          <SidebarItem icon={ShoppingCart} label="Sales" hasSub />
          <SidebarItem icon={Briefcase} label="Purchases" hasSub />
          <SidebarItem icon={Truck} label="Cargo" />
          <SidebarItem icon={Settings} label="Projects" />

          <div className="mt-6 mb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Finance</div>
          <SidebarItem icon={Calculator} label="Accounting" hasSub />
          <SidebarItem icon={Wallet} label="Adv. Accounting" />
          <SidebarItem icon={CreditCard} label="POS" />

          <div className="mt-6 mb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Other</div>
          <SidebarItem icon={Users} label="HRM" />
          <SidebarItem icon={Users} label="CRM" />
          <SidebarItem icon={Hotel} label="Hotel & Room" />
          <SidebarItem icon={Utensils} label="Restaurant" />
          <SidebarItem icon={Headphones} label="Helpdesk" />
        </div>

        <div className="p-4 border-t border-slate-100">
           <SidebarItem icon={Settings} label="Settings" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-6 shrink-0 z-50 relative">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-md lg:hidden"
            >
              <Menu className="h-5 w-5 text-slate-600" />
            </button>
            
            <div className="hidden md:flex relative w-64 lg:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder={`Search ${activeDashboard}...`} 
                className="w-full h-10 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
             {/* Header Actions */}
             <div className="relative">
               <button 
                 onClick={() => toggleMenu('create')}
                 className={`header-dropdown-trigger flex items-center gap-1 px-2 py-1.5 rounded-lg border transition-all
                   ${activeMenu === 'create' ? 'bg-brand-50 border-brand-200 text-brand-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}
                 `}
               >
                 <PlusCircle className="h-5 w-5 text-brand-600" />
                 <ChevronDown className="h-3 w-3 opacity-50" />
               </button>
               {activeMenu === 'create' && (
                  <CreateMegaMenu />
               )}
            </div>

            <div className="relative">
               <button 
                 onClick={() => toggleMenu('reports')}
                 className={`header-dropdown-trigger flex items-center gap-1 px-2 py-1.5 rounded-lg border transition-all
                   ${activeMenu === 'reports' ? 'bg-brand-50 border-brand-200 text-brand-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}
                 `}
               >
                 <FileClock className="h-5 w-5 text-blue-600" />
                 <ChevronDown className="h-3 w-3 opacity-50" />
               </button>
               {activeMenu === 'reports' && (
                 <ReportsMegaMenu />
               )}
            </div>

            <Button 
              variant="outline" 
              size="sm" 
              className="hidden sm:flex border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-brand-700"
              onClick={() => setIsWorkspaceModalOpen(true)}
            >
              <Plus className="h-4 w-4 mr-1.5 text-brand-600" />
              Create Workspace
            </Button>
            
            {/* Workspace Switcher */}
            <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
               <LayoutGrid className="h-4 w-4 text-brand-600" />
               AloIT
               <ChevronDown className="h-3 w-3 text-slate-400" />
            </button>

             {/* Language Switcher */}
            <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
               <Globe className="h-4 w-4 text-slate-400" />
               EN
               <ChevronDown className="h-3 w-3 text-slate-400" />
            </button>

            <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>
            
            {/* Profile Menu */}
            <div className="relative">
              <button 
                onClick={toggleProfileMenu}
                className="profile-dropdown-trigger flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-1.5 pr-3 rounded-full border border-transparent hover:border-slate-200 transition-all group"
              >
                <div className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-medium">
                  MK
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900">Mahdi</p>
                </div>
                <ChevronDown className="h-3 w-3 text-slate-400 ml-1" />
              </button>

              {isProfileMenuOpen && (
                <div className="profile-dropdown-content absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 p-2 animate-in fade-in zoom-in-95 duration-200 z-50">
                    <div className="px-3 py-2 border-b border-slate-100 mb-2">
                        <p className="text-sm font-medium text-slate-900">Mahdi Karim</p>
                        <p className="text-xs text-slate-500">admin@aloit.com</p>
                    </div>
                    <button className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-3 transition-colors">
                        <User className="h-4 w-4 text-slate-500" />
                        Profile
                    </button>
                    <button onClick={onLogout} className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-3 transition-colors">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </button>
                </div>
              )}
            </div>

            <button onClick={onLogout} className="lg:hidden p-2 text-slate-400 hover:text-red-500">
               <LogOut className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
           <div className="max-w-7xl mx-auto space-y-10">
              
              {activeDashboard === 'overview' && (
                <OverviewDashboard onCreateCustomer={() => setIsCustomerModalOpen(true)} />
              )}
              {activeDashboard === 'project' && <ProjectDashboard />}
              {activeDashboard === 'accounting' && <AccountingDashboard />}
              {activeDashboard === 'hrm' && <HRMDashboard />}
              {activeDashboard === 'cargo' && <CargoDashboard />}
              {activeDashboard === 'pos' && <POSDashboard />}
              {activeDashboard === 'crm' && <CRMDashboard />}
              {activeDashboard === 'hotel' && <HotelDashboard />}

              {/* Footer */}
              <div className="text-center text-xs text-slate-400 py-6">
                 Copyright © nNur Inc. 2026
              </div>

           </div>
        </div>
      </main>
    </div>
  );
};

// --- Dashboard Sub-Components ---

const OverviewDashboard = ({ onCreateCustomer }: { onCreateCustomer: () => void }) => (
  <div className="space-y-10 animate-in fade-in duration-500">
    {/* Welcome Banner */}
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 shadow-lg">
        <div className="absolute top-0 right-0 p-16 opacity-10">
          <LayoutDashboard className="h-64 w-64 transform rotate-12" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Welcome back, Mahdi!</h1>
            <p className="text-slate-300 max-w-xl">
              You have <span className="text-white font-medium">3 approvals</span> pending and <span className="text-white font-medium">5 new invoices</span> to review today.
            </p>
          </div>
          <div className="flex gap-3">
              <Button className="bg-white text-slate-900 hover:bg-slate-100 border-none shadow-none">
                <FileText className="h-4 w-4 mr-2" />
                New Invoice
              </Button>
              <Button 
              onClick={onCreateCustomer}
              className="bg-brand-600 hover:bg-brand-500 border-none text-white"
            >
                <UserPlus className="h-4 w-4 mr-2" />
                New Customer
              </Button>
          </div>
        </div>
    </div>

    {/* Quick Actions Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Approvals Widget */}
        <Card className="col-span-1 md:col-span-2 lg:col-span-2 h-full flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold text-slate-800">Pending Approvals</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-brand-600 hover:text-brand-700 h-8">View All</Button>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-center">
              <div className="flex flex-col items-center justify-center py-6 text-center border-2 border-dashed border-slate-100 rounded-lg bg-slate-50/50">
                <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
                    <CheckSquare className="h-6 w-6 text-slate-300" />
                </div>
                <p className="text-sm font-medium text-slate-900">All caught up!</p>
                <p className="text-xs text-slate-500 mt-1">There are no pending approvals for you right now.</p>
              </div>
          </CardContent>
        </Card>

        {/* Transactions Shortcuts */}
        <Card className="h-full bg-white flex flex-col">
          <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold text-slate-800">Quick Transactions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 flex-1">
              <ShortcutButton icon={ArrowDownLeft} label="Income" color="emerald" />
              <ShortcutButton icon={ArrowUpRight} label="Expense" color="red" />
              <ShortcutButton icon={Wallet} label="Bank Transfer" color="blue" />
              <ShortcutButton icon={CreditCard} label="Card Deposit" color="purple" />
          </CardContent>
        </Card>
    </div>

    {/* Create New Section */}
    <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center">
          <Plus className="mr-2 h-5 w-5 text-brand-600" />
          Create New
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <CreateCard 
            icon={Users} 
            title="Parties" 
            items={['Customer', 'Vendor', 'Shipper', 'Staff']} 
          />
          <CreateCard 
            icon={ShoppingCart} 
            title="Sales" 
            items={['Invoice', 'Product', 'Service']} 
          />
          <CreateCard 
            icon={Briefcase} 
            title="Purchase" 
            items={['Purchase Order', 'Vendor Bill']} 
          />
          <CreateCard 
            icon={Building} 
            title="Finance" 
            items={['Journal Entry', 'Payment', 'Asset']} 
          />
        </div>
    </div>

    {/* Admin & Utilities Section */}
    <div className="space-y-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold text-slate-800 flex items-center">
            <Wrench className="mr-2 h-5 w-5 text-brand-600" />
            Admin & Utilities
          </h2>
          <p className="text-sm text-slate-500">Manage settings, workspaces, and supporting tools.</p>
        </div>

        <Card className="p-6">
          <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Settings className="h-5 w-5 text-orange-600" />
              </div>
              <h3 className="font-semibold text-slate-800">Workspace & Settings</h3>
          </div>
          
          <div className="space-y-3">
              <AdminActionButton icon={Plus} label="Create Workspace" onClick={() => {}} />
              <AdminActionButton icon={Building} label="Company Settings" />
              <AdminActionButton icon={Layers} label="Category Settings" />
          </div>
        </Card>
    </div>
  </div>
);

const ProjectDashboard = () => (
  <div className="space-y-6 animate-in fade-in duration-500">
     <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Project Overview</h2>
        <Button className="bg-blue-600 text-white"><Plus className="h-4 w-4 mr-2" /> New Project</Button>
     </div>
     <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Active Projects" value="12" icon={Layers} color="blue" />
        <StatCard label="Pending Tasks" value="34" icon={CheckSquare} color="amber" />
        <StatCard label="Team Members" value="8" icon={Users} color="emerald" />
        <StatCard label="Total Hours" value="1,240" icon={FileClock} color="purple" />
     </div>
     <Card className="min-h-[300px] flex items-center justify-center border-dashed">
        <div className="text-center text-slate-400">
           <Layers className="h-12 w-12 mx-auto mb-2 opacity-20" />
           <p>Project Timeline Visualization Placeholder</p>
        </div>
     </Card>
  </div>
);

const AccountingDashboard = () => (
  <div className="space-y-6 animate-in fade-in duration-500">
     <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Accounting & Finance</h2>
        <Button className="bg-emerald-600 text-white"><Plus className="h-4 w-4 mr-2" /> Record Transaction</Button>
     </div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900 text-white border-none">
           <CardContent className="p-6">
              <p className="text-slate-400 text-sm">Total Revenue</p>
              <h3 className="text-3xl font-bold mt-1">$124,500.00</h3>
              <div className="flex items-center text-emerald-400 text-sm mt-2">
                 <ArrowUpRight className="h-4 w-4 mr-1" /> +12% this month
              </div>
           </CardContent>
        </Card>
        <Card>
           <CardContent className="p-6">
              <p className="text-slate-500 text-sm">Total Expenses</p>
              <h3 className="text-3xl font-bold mt-1 text-slate-900">$42,300.00</h3>
              <div className="flex items-center text-red-500 text-sm mt-2">
                 <ArrowUpRight className="h-4 w-4 mr-1" /> +5% this month
              </div>
           </CardContent>
        </Card>
        <Card>
           <CardContent className="p-6">
              <p className="text-slate-500 text-sm">Net Profit</p>
              <h3 className="text-3xl font-bold mt-1 text-emerald-600">$82,200.00</h3>
              <div className="flex items-center text-emerald-600 text-sm mt-2">
                 <TrendingUp className="h-4 w-4 mr-1" /> Healthy margin
              </div>
           </CardContent>
        </Card>
     </div>
  </div>
);

const HRMDashboard = () => (
  <div className="space-y-6 animate-in fade-in duration-500">
     <h2 className="text-2xl font-bold text-slate-900">Human Resources</h2>
     <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Employees" value="45" icon={Users} color="blue" />
        <StatCard label="On Leave" value="2" icon={Contact} color="orange" />
        <StatCard label="New Hires" value="3" icon={UserPlus} color="green" />
        <StatCard label="Open Positions" value="5" icon={Briefcase} color="purple" />
     </div>
  </div>
);

const CargoDashboard = () => (
  <div className="space-y-6 animate-in fade-in duration-500">
     <h2 className="text-2xl font-bold text-slate-900">Logistics & Cargo</h2>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Shipments in Transit" value="18" icon={Truck} color="blue" />
        <StatCard label="Pending Delivery" value="5" icon={Package} color="amber" />
        <StatCard label="Containers" value="12" icon={Container} color="slate" />
     </div>
  </div>
);

const POSDashboard = () => (
   <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Point of Sale</h2>
        <Button className="bg-brand-600 text-white">Open Register</Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <StatCard label="Today's Sales" value="$1,204" icon={Coins} color="emerald" />
         <StatCard label="Transactions" value="45" icon={Receipt} color="blue" />
      </div>
   </div>
);

const CRMDashboard = () => (
   <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-slate-900">CRM & Leads</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <StatCard label="New Leads" value="24" icon={UserPlus} color="blue" />
         <StatCard label="Active Deals" value="12" icon={Briefcase} color="emerald" />
         <StatCard label="Pipeline Value" value="$450k" icon={DollarSignIcon} color="amber" />
      </div>
   </div>
);

const HotelDashboard = () => (
   <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-slate-900">Hotel Management</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <StatCard label="Occupancy" value="78%" icon={BedDouble} color="purple" />
         <StatCard label="Check-ins Today" value="12" icon={User} color="blue" />
         <StatCard label="Check-outs" value="8" icon={LogOut} color="orange" />
         <StatCard label="Available Rooms" value="14" icon={KeyIcon} color="emerald" />
      </div>
   </div>
);

// --- Helpers ---

const StatCard = ({ label, value, icon: Icon, color }: any) => {
   const colors: any = {
      blue: 'bg-blue-50 text-blue-600',
      emerald: 'bg-emerald-50 text-emerald-600',
      green: 'bg-green-50 text-green-600',
      amber: 'bg-amber-50 text-amber-600',
      orange: 'bg-orange-50 text-orange-600',
      purple: 'bg-purple-50 text-purple-600',
      slate: 'bg-slate-100 text-slate-600',
   };
   return (
      <Card>
         <CardContent className="p-6 flex items-center justify-between">
            <div>
               <p className="text-sm font-medium text-slate-500">{label}</p>
               <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
            </div>
            <div className={`p-3 rounded-lg ${colors[color] || colors.blue}`}>
               <Icon className="h-6 w-6" />
            </div>
         </CardContent>
      </Card>
   )
}

// Icon Helpers (Missing icons)
const DollarSignIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
)
const KeyIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>
)


// Reused Components (MegaMenu, etc) - Kept largely the same but moved for structure
const CreateMegaMenu = () => (
   <div className="header-dropdown-content absolute top-full right-0 mt-2 w-[800px] bg-white rounded-xl shadow-xl border border-slate-200 p-6 grid grid-cols-4 gap-6 animate-in fade-in zoom-in-95 duration-200 z-50">
      <MegaMenuColumn 
        icon={Users} 
        title="Users" 
        items={['Customer', 'Vendor', 'Shipper', 'Consignee', 'Staff', 'Employee']} 
        actionIcon={Plus}
      />
      <MegaMenuColumn 
        icon={Coins} 
        title="Transactions" 
        items={['Advance', 'Check', 'Expense', 'Income', 'Card Deposit', 'Bank Transfer', 'Owners Contrib.', 'Owners Drawing']} 
        actionIcon={Plus}
      />
      <MegaMenuColumn 
        icon={ShoppingCart} 
        title="Sales" 
        items={['Invoice', 'Payment', 'Product', 'Service']} 
        actionIcon={Plus}
      />
      <MegaMenuColumn 
        icon={Briefcase} 
        title="Purchase" 
        items={['Purchase', 'Payment']} 
        actionIcon={Plus}
      />
   </div>
)

const ReportsMegaMenu = () => (
   <div className="header-dropdown-content absolute top-full right-0 mt-2 w-[900px] bg-white rounded-xl shadow-xl border border-slate-200 p-6 grid grid-cols-4 gap-6 animate-in fade-in zoom-in-95 duration-200 z-50">
      <MegaMenuColumn 
        icon={Landmark} 
        title="Financial Reports" 
        color="text-blue-600"
        items={['Profit & Loss', 'Balance Sheet', 'Trial Balance', 'Ledger Book', 'Daily Cash Report', 'Expense Statement', 'Income Statement', 'VAT/GST Summary', 'Financial Ratios', 'Currency Exposure', 'Currency Gains/Losses']} 
        itemIcon={FileBarChart}
      />
      <MegaMenuColumn 
        icon={TrendingUp} 
        title="Sales Reports" 
        color="text-emerald-600"
        items={['Sales Summary', 'Invoice Summary', 'Sales Report', 'Receivables', 'Customer P&L', 'Customer SoA', 'Due Reports']} 
        itemIcon={FileBarChart}
      />
      <MegaMenuColumn 
        icon={ShoppingCart} 
        title="Purchase Reports" 
        color="text-amber-600"
        items={['Payables', 'Purchase Summary']} 
        itemIcon={FileBarChart}
      />
      <MegaMenuColumn 
        icon={Layers} 
        title="Other Reports" 
        color="text-purple-600"
        items={['Attendance', 'Payroll', 'POS Report', 'Lead Report', 'Deal Report', 'Project Report', 'Cash Flow Analysis', 'Revenue Forecast', 'AI Analytics', 'Term Sales Report', 'Inventory Movement']} 
        itemIcon={FileBarChart}
      />
   </div>
)

// Helper Components 
const MegaMenuColumn = ({ icon: Icon, title, items, actionIcon: ActionIcon, itemIcon: ItemIcon, color }: any) => {
   return (
      <div className="space-y-3">
         <div className={`flex items-center gap-2 font-medium ${color || 'text-brand-600'}`}>
            {Icon && <Icon className="h-4 w-4" />}
            <span className="text-sm">{title}</span>
         </div>
         <ul className="space-y-1">
            {items.map((item: string, idx: number) => (
               <li key={idx}>
                  <button className="w-full flex items-center text-left gap-2 px-2 py-1.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-md transition-colors group">
                     {ActionIcon && <ActionIcon className="h-3 w-3 text-brand-500 opacity-60 group-hover:opacity-100" />}
                     {ItemIcon && <ItemIcon className="h-3 w-3 text-slate-400 group-hover:text-brand-500" />}
                     <span>{item}</span>
                  </button>
               </li>
            ))}
         </ul>
      </div>
   );
};

const ShortcutButton = ({ icon: Icon, label, color }: any) => {
   const colorClasses: any = {
     emerald: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border-emerald-100',
     red: 'bg-red-50 text-red-600 hover:bg-red-100 border-red-100',
     blue: 'bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-100',
     purple: 'bg-purple-50 text-purple-600 hover:bg-purple-100 border-purple-100',
   };

   return (
     <button className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${colorClasses[color] || colorClasses.blue}`}>
        <Icon className="h-5 w-5 mb-2" />
        <span className="text-xs font-medium">{label}</span>
     </button>
   )
}

const CreateCard = ({ icon: Icon, title, items }: any) => (
  <Card className="hover:shadow-md transition-shadow border-slate-200">
     <div className="p-4">
        <div className="flex items-center gap-3 mb-4">
           <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
             <Icon className="h-4 w-4" />
           </div>
           <h3 className="font-semibold text-slate-800">{title}</h3>
        </div>
        <div className="space-y-1">
           {items.map((item: string, idx: number) => (
              <button key={idx} className="w-full text-left px-2 py-1.5 text-sm text-slate-500 hover:text-brand-600 hover:bg-brand-50 rounded-md transition-colors flex items-center justify-between group">
                 {item}
                 <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
           ))}
        </div>
     </div>
  </Card>
);

const ReportCategoryCard = ({ icon: Icon, color, title, items }: any) => {
   const colorMap: any = {
      blue: 'text-blue-600 bg-blue-50',
      emerald: 'text-emerald-600 bg-emerald-50',
      amber: 'text-amber-600 bg-amber-50',
      purple: 'text-purple-600 bg-purple-50',
      cyan: 'text-cyan-600 bg-cyan-50'
   };

   return (
      <Card className="h-full">
         <CardHeader className="flex flex-row items-center gap-3 pb-3">
             <div className={`p-2 rounded-lg ${colorMap[color] || colorMap.blue}`}>
                <Icon className="h-4 w-4" />
             </div>
             <CardTitle className="text-base font-semibold text-slate-800">{title}</CardTitle>
         </CardHeader>
         <CardContent>
             <ul className="space-y-1">
                {items.map((item: string, idx: number) => (
                   <li key={idx}>
                      <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-brand-700 rounded-md transition-colors group">
                         <div className="flex items-center gap-3">
                            <FileBarChart className="h-3.5 w-3.5 text-slate-400 group-hover:text-brand-500" />
                            <span>{item}</span>
                         </div>
                         <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400" />
                      </button>
                   </li>
                ))}
             </ul>
         </CardContent>
      </Card>
   );
}

const AdminActionButton = ({ icon: Icon, label, onClick }: any) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-lg transition-all group"
  >
     <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-slate-500 shadow-sm">
           <Icon className="h-4 w-4" />
        </div>
        <span className="text-sm font-medium text-slate-700">{label}</span>
     </div>
     <ChevronRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
  </button>
);

// Helper Icons
const ArrowRight = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
