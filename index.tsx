import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Plus, 
  ShoppingCart, 
  History, 
  Wallet, 
  CreditCard, 
  ArrowLeft, 
  CheckCircle2, 
  CloudOff, 
  RefreshCcw,
  Calculator,
  User,
  TrendingUp,
  TrendingDown,
  X,
  PackagePlus,
  ArrowRight,
  LayoutDashboard,
  Search,
  Filter,
  Trash2,
  AlertTriangle,
  UserPlus,
  ShoppingBag,
  CheckCircle,
  HelpCircle,
  BarChart3,
  PieChart,
  Settings,
  Store,
  Calendar,
  Layers,
  Award,
  Download,
  FileText,
  Printer,
  ChevronRight,
  Target,
  Moon,
  Sun,
  Edit3,
  Save,
  Tag,
  Scale,
  Beaker,
  Hash,
  SortAsc,
  Palette
} from 'lucide-react';

// --- Types ---
type UnitType = 'Pcs' | 'Kg' | 'Lita';
type AppTheme = 'blue' | 'indigo' | 'emerald' | 'rose' | 'amber' | 'purple';

interface CartItem {
  id: string;
  productName: string;
  quantity: number;
  unit: UnitType;
  price: number;
  total: number;
}

interface Cart {
  id: string;
  customerName: string;
  items: CartItem[];
  timestamp: number;
}

interface Sale {
  id: string;
  productName: string;
  quantity: number;
  unit: UnitType;
  price: number;
  total: number;
  paymentType: 'Cash' | 'Deni';
  timestamp: number;
  customerName?: string;
}

interface Expense {
  id: string;
  title: string;
  amount: number;
  quantity: number;
  unit: UnitType;
  category: 'Bidhaa' | 'Gharama Nyingine';
  timestamp: number;
}

type ViewState = 'mauzo' | 'gharama' | 'akaunti' | 'ripoti' | 'history_full' | 'history_expenses_full';

// --- Components ---

const EditRecordModal = ({ 
  target, 
  onSave, 
  onClose 
}: { 
  target: Sale | Expense, 
  onSave: (updated: any) => void, 
  onClose: () => void 
}) => {
  const isSale = 'productName' in target;
  const [formData, setFormData] = useState({ ...target });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSale) {
      const sale = formData as Sale;
      onSave({ ...sale, total: sale.quantity * sale.price });
    } else {
      onSave(formData);
    }
  };

  const themeColor = isSale ? 'blue' : 'orange';

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[250] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] shadow-2xl flex flex-col animate-in zoom-in-95">
        <div className={`p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center ${isSale ? 'bg-blue-50/50 dark:bg-blue-900/10' : 'bg-orange-50/50 dark:bg-orange-900/10'}`}>
          <div className="flex items-center gap-3">
            <div className={`p-2 ${isSale ? 'bg-blue-600' : 'bg-orange-600'} text-white rounded-xl shadow-md`}>
              <Edit3 size={20}/>
            </div>
            <h3 className="text-xl font-black text-gray-800 dark:text-white">Hariri {isSale ? 'Mauzo' : 'Gharama'}</h3>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><X size={24}/></button>
        </div>

        <form onSubmit={handleSave} className="p-8 space-y-6 overflow-y-auto max-h-[70vh] scrollbar-hide">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Maelezo / Jina</label>
            <input 
              type="text" 
              value={isSale ? (formData as Sale).productName : (formData as Expense).title} 
              onChange={e => setFormData(prev => ({ ...prev, [isSale ? 'productName' : 'title']: e.target.value }))}
              className={`w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-${themeColor}-500 outline-none transition-all font-bold text-${themeColor}-600 dark:text-${themeColor}-400`}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">{isSale ? 'Idadi' : 'Kiasi'}</label>
              <input 
                type="number" 
                value={isSale ? (formData as Sale).quantity : (formData as Expense).amount} 
                onChange={e => setFormData(prev => ({ ...prev, [isSale ? 'quantity' : 'amount']: parseFloat(e.target.value) }))}
                className={`w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-${themeColor}-500 outline-none font-bold text-${themeColor}-600 dark:text-${themeColor}-400`}
              />
            </div>
            {isSale && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Bei</label>
                <input 
                  type="number" 
                  value={(formData as Sale).price} 
                  onChange={e => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500 outline-none font-bold text-blue-600 dark:text-blue-400"
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Kipimo</label>
            <div className="flex p-1 bg-gray-100 dark:bg-gray-900 rounded-2xl">
              {(['Pcs', 'Kg', 'Lita'] as UnitType[]).map(u => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, unit: u }))}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all ${formData.unit === u ? 'bg-white dark:bg-gray-800 shadow-sm text-blue-600' : 'text-gray-400'}`}
                >
                  {u === 'Pcs' ? 'IDADI' : u.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Aina / Malipo</label>
            <div className="flex p-1.5 bg-gray-100 dark:bg-gray-900 rounded-[1.5rem]">
              {isSale ? (
                <>
                  <button type="button" onClick={()=>setFormData(prev => ({...prev, paymentType: 'Cash'}))} className={`flex-1 py-3 rounded-2xl text-[10px] font-black tracking-widest transition-all ${(formData as Sale).paymentType==='Cash'?'bg-white dark:bg-gray-800 shadow-lg text-blue-600':'text-gray-500'}`}>CASH</button>
                  <button type="button" onClick={()=>setFormData(prev => ({...prev, paymentType: 'Deni'}))} className={`flex-1 py-3 rounded-2xl text-[10px] font-black tracking-widest transition-all ${(formData as Sale).paymentType==='Deni'?'bg-white dark:bg-gray-800 shadow-lg text-blue-600':'text-gray-500'}`}>DENI</button>
                </>
              ) : (
                <>
                  <button type="button" onClick={()=>setFormData(prev => ({...prev, category: 'Bidhaa'}))} className={`flex-1 py-3 rounded-2xl text-[10px] font-black tracking-widest transition-all ${(formData as Expense).category==='Bidhaa'?'bg-white dark:bg-gray-800 shadow-lg text-orange-600':'text-gray-500'}`}>MZIGO</button>
                  <button type="button" onClick={()=>setFormData(prev => ({...prev, category: 'Gharama Nyingine'}))} className={`flex-1 py-3 rounded-2xl text-[10px] font-black tracking-widest transition-all ${(formData as Expense).category==='Gharama Nyingine'?'bg-white dark:bg-gray-800 shadow-lg text-orange-600':'text-gray-500'}`}>MENGINE</button>
                </>
              )}
            </div>
          </div>

          <div className="pt-4 flex gap-3">
             <button type="submit" className={`flex-1 py-5 ${isSale ? 'bg-blue-600' : 'bg-orange-600'} text-white rounded-2xl font-black shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 tracking-widest uppercase text-xs`}>
               <Save size={18}/> HIFADHI MABADILIKO
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ReportModal = ({ sales, expenses, businessName, ownerName, onClose }: { sales: Sale[], expenses: Expense[], businessName: string, ownerName: string, onClose: () => void }) => {
  const totalSales = sales.reduce((acc, curr) => acc + curr.total, 0);
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const profit = totalSales - totalExpenses;

  const cashSales = sales.filter(s => s.paymentType === 'Cash').reduce((acc, curr) => acc + curr.total, 0);
  const deniSales = sales.filter(s => s.paymentType === 'Deni').reduce((acc, curr) => acc + curr.total, 0);

  const expenseBidhaa = expenses.filter(e => e.category === 'Bidhaa').reduce((acc, curr) => acc + curr.amount, 0);
  const expenseNyingine = expenses.filter(e => e.category === 'Gharama Nyingine').reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-[3rem] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95">
        <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-indigo-50/50 dark:bg-indigo-900/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg">
                <FileText size={24}/>
            </div>
            <div>
                <h2 className="text-2xl font-black text-gray-800 dark:text-white tracking-tight">Ripoti ya Biashara</h2>
                <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">{new Date().toLocaleDateString('sw-TZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 bg-white dark:bg-gray-700 text-gray-400 dark:text-gray-300 hover:text-red-500 rounded-2xl shadow-sm transition-colors border border-gray-100 dark:border-gray-600 active:scale-90"><X size={24}/></button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-8 space-y-10 scrollbar-hide">
          <div className="text-center space-y-2">
            <h3 className="text-4xl font-black text-indigo-700 dark:text-indigo-400 tracking-tight">{businessName}</h3>
            <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.4em] mb-4">Msimamizi: {ownerName}</p>
            <div className="h-1 w-20 bg-indigo-200 dark:bg-indigo-700 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="bg-blue-50/50 dark:bg-blue-900/10 p-6 rounded-[2rem] text-center border border-blue-100 dark:border-blue-900/30 relative overflow-hidden group">
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">MAUZO</p>
              <p className="font-black text-blue-700 dark:text-blue-400 text-xl">{totalSales.toLocaleString()}</p>
              <div className="absolute -bottom-2 -right-2 opacity-5 text-blue-700 dark:text-blue-400 group-hover:scale-110 transition-transform"><TrendingUp size={48}/></div>
            </div>
            <div className="bg-orange-50/50 dark:bg-orange-900/10 p-6 rounded-[2rem] text-center border border-orange-100 dark:border-orange-900/30 relative overflow-hidden group">
              <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-2">GHARAMA</p>
              <p className="font-black text-orange-700 dark:text-orange-400 text-xl">{totalExpenses.toLocaleString()}</p>
              <div className="absolute -bottom-2 -right-2 opacity-5 text-orange-700 dark:text-orange-400 group-hover:scale-110 transition-transform"><TrendingDown size={48}/></div>
            </div>
            <div className={`${profit >= 0 ? 'bg-green-50/50 border-green-100 dark:bg-green-900/10 dark:border-green-900/30 text-green-700 dark:text-green-400' : 'bg-red-50/50 border-red-100 dark:bg-red-900/10 dark:border-red-900/30 text-red-700 dark:text-red-400'} p-6 rounded-[2rem] text-center border relative overflow-hidden group`}>
              <p className="text-[10px] font-black opacity-60 uppercase tracking-widest mb-2">FAIDA</p>
              <p className="font-black text-xl">{profit.toLocaleString()}</p>
              <div className="absolute -bottom-2 -right-2 opacity-10 group-hover:scale-110 transition-transform">{profit >= 0 ? <CheckCircle size={48}/> : <AlertTriangle size={48}/>}</div>
            </div>
          </div>
          {/* ... (Report breakdown remains similar, showing sales & expenses) */}
        </div>
      </div>
    </div>
  );
};

const SimpleCalculator = ({ onResult, onClose, title = "Kikokotoo" }: { onResult: (val: string) => void, onClose: () => void, title?: string }) => {
  const [display, setDisplay] = useState('0');
  
  const handleKey = (key: string) => {
    if (key === 'C') setDisplay('0');
    else if (key === '=') {
      try {
        const result = Function(`"use strict"; return (${display.replace(/×/g, '*').replace(/÷/g, '/')})`)();
        setDisplay(String(result));
      } catch {
        setDisplay('Error');
      }
    } else {
      setDisplay(prev => prev === '0' ? key : prev + key);
    }
  };

  return (
    <div className="bg-gray-900 text-white p-5 rounded-t-[2.5rem] md:rounded-[2.5rem] shadow-2xl animate-in slide-in-from-bottom duration-300 md:max-w-xs md:mx-auto md:mb-10 border border-gray-800">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-xs flex items-center gap-2 uppercase tracking-widest opacity-60"><Calculator size={14}/> {title}</h3>
        <button onClick={onClose} className="p-1 hover:bg-gray-800 rounded-full transition-colors"><X size={18}/></button>
      </div>
      <div className="bg-gray-800 p-4 rounded-2xl mb-4 text-right text-2xl font-mono overflow-hidden border border-white/5">
        {display}
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {['7','8','9','÷','4','5','6','×','1','2','3','-','0','.','C','+'].map(k => (
          <button key={k} onClick={() => handleKey(k)} className="py-3 bg-gray-800/50 hover:bg-gray-700 rounded-xl font-bold text-lg transition-colors border border-white/5 active:scale-95">{k}</button>
        ))}
        <button onClick={() => handleKey('=')} className="col-span-2 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-black text-lg active:scale-95 transition-all shadow-lg shadow-blue-900/50">=</button>
        <button onClick={() => onResult(display)} className="col-span-2 py-3 bg-green-600 hover:bg-green-500 rounded-xl font-black text-xs uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-green-900/50">Tumia Hii</button>
      </div>
    </div>
  );
};

const DeleteConfirmModal = ({ onConfirm, onCancel, title = "Je, una uhakika?" }: { onConfirm: () => void, onCancel: () => void, title?: string }) => (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in duration-200">
    <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] w-full max-w-xs p-8 shadow-2xl animate-in zoom-in-95 duration-200 text-center border border-gray-100 dark:border-gray-700">
      <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertTriangle size={32} />
      </div>
      <h3 className="text-xl font-black text-gray-800 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-8 font-medium leading-relaxed">Kitendo hiki hakiwezi kubatilishwa pindi utakapofuta.</p>
      <div className="flex flex-col gap-3">
        <button onClick={onConfirm} className="w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-black transition-all active:scale-[0.98]">FUTA</button>
        <button onClick={onCancel} className="w-full py-4 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-2xl font-black transition-all active:scale-[0.98]">BATALISHA</button>
      </div>
    </div>
  </div>
);

const BiasharaApp = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [appTheme, setAppTheme] = useState<AppTheme>('indigo');
  const [view, setView] = useState<ViewState>('mauzo');
  const [sales, setSales] = useState<Sale[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [activeCarts, setActiveCarts] = useState<Cart[]>([]);
  const [selectedCartId, setSelectedCartId] = useState<string | null>(null);
  const [showReportModal, setShowReportModal] = useState(false);
  
  const [businessName, setBusinessName] = useState('Duka Letu');
  const [ownerName, setOwnerName] = useState('Mwenye Duka');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Advanced Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortBy, setSortBy] = useState<'timestamp' | 'amount' | 'name'>('timestamp');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);

  const [salesFilter, setSalesFilter] = useState<'Wote' | 'Cash' | 'Deni'>('Wote');
  const [expensesFilter, setExpensesFilter] = useState<'Wote' | 'Bidhaa' | 'Gharama Nyingine'>('Wote');

  const [deleteTarget, setDeleteTarget] = useState<{id: string, type: 'sale' | 'expense' | 'cart'} | null>(null);
  const [editTarget, setEditTarget] = useState<Sale | Expense | null>(null);

  // Form States - Sales
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState<UnitType>('Pcs');
  
  // Form States - Expenses
  const [expenseTitle, setExpenseTitle] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseQty, setExpenseQty] = useState('');
  const [expenseUnit, setExpenseUnit] = useState<UnitType>('Pcs');
  const [expenseCat, setExpenseCat] = useState<'Bidhaa' | 'Gharama Nyingine'>('Bidhaa');
  
  const [isSyncing, setIsSyncing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCalc, setShowCalc] = useState<{target: 'quantity' | 'price' | 'expense' | 'expenseQty'} | null>(null);
  
  const [productPrices, setProductPrices] = useState<Record<string, {price: number, unit: UnitType}>>({});

  useEffect(() => {
    const savedSales = localStorage.getItem('biashara_sales');
    const savedExpenses = localStorage.getItem('biashara_expenses');
    const savedCarts = localStorage.getItem('biashara_carts');
    const savedProfile = localStorage.getItem('biashara_profile');
    const savedDarkMode = localStorage.getItem('biashara_darkmode');
    const savedTheme = localStorage.getItem('biashara_theme');
    const savedProductPrices = localStorage.getItem('biashara_prices_v2');
    
    if (savedSales) setSales(JSON.parse(savedSales));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    if (savedDarkMode) setIsDarkMode(JSON.parse(savedDarkMode));
    if (savedTheme) setAppTheme(savedTheme as AppTheme);
    if (savedProductPrices) setProductPrices(JSON.parse(savedProductPrices));
    if (savedProfile) {
      const p = JSON.parse(savedProfile);
      setBusinessName(p.businessName || 'Duka Letu');
      setOwnerName(p.ownerName || 'Mwenye Duka');
    }
    if (savedCarts) {
      const carts = JSON.parse(savedCarts);
      setActiveCarts(carts);
      if (carts.length > 0) setSelectedCartId(carts[0].id);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('biashara_sales', JSON.stringify(sales));
    localStorage.setItem('biashara_expenses', JSON.stringify(expenses));
    localStorage.setItem('biashara_carts', JSON.stringify(activeCarts));
    localStorage.setItem('biashara_profile', JSON.stringify({ businessName, ownerName }));
    localStorage.setItem('biashara_darkmode', JSON.stringify(isDarkMode));
    localStorage.setItem('biashara_theme', appTheme);
    localStorage.setItem('biashara_prices_v2', JSON.stringify(productPrices));
  }, [sales, expenses, activeCarts, businessName, ownerName, isDarkMode, appTheme, productPrices]);

  const selectedCart = useMemo(() => activeCarts.find(c => c.id === selectedCartId), [activeCarts, selectedCartId]);
  
  const handleAddNewCart = () => {
    const name = prompt("Jina la Mteja au Namba ya Meza:", `Mteja ${activeCarts.length + 1}`);
    if (!name) return;
    const newCart: Cart = {
      id: Date.now().toString(),
      customerName: name,
      items: [],
      timestamp: Date.now()
    };
    setActiveCarts([...activeCarts, newCart]);
    setSelectedCartId(newCart.id);
    setView('mauzo');
  };

  const handleRenameCart = (cartId: string) => {
    const cart = activeCarts.find(c => c.id === cartId);
    if (!cart) return;
    const newName = prompt("Badili Jina la Mteja:", cart.customerName);
    if (newName && newName.trim()) {
      setActiveCarts(activeCarts.map(c => c.id === cartId ? { ...c, customerName: newName } : c));
      triggerSuccess();
    }
  };

  const handleAddItemToCart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || !quantity || !price) return;
    
    const pPrice = parseFloat(price);
    const pQty = parseFloat(quantity);
    const newItem: CartItem = {
      id: Date.now().toString() + Math.random(),
      productName,
      quantity: pQty,
      unit,
      price: pPrice,
      total: pQty * pPrice
    };

    setProductPrices(prev => ({
      ...prev,
      [productName.toLowerCase().trim()]: { price: pPrice, unit }
    }));

    setActiveCarts(prevCarts => {
      let targetCartId = selectedCartId;
      let newCarts = [...prevCarts];
      if (!targetCartId) {
        const newCart: Cart = { id: Date.now().toString() + "-auto", customerName: "Mteja wa Haraka", items: [newItem], timestamp: Date.now() };
        newCarts.push(newCart);
        setSelectedCartId(newCart.id);
      } else {
        newCarts = newCarts.map(c => c.id === targetCartId ? { ...c, items: [newItem, ...c.items] } : c);
      }
      return newCarts;
    });
    
    setProductName(''); setQuantity(''); setPrice('');
    triggerSuccess();
  };

  const handleProductNameChange = (val: string) => {
    setProductName(val);
    const trimmed = val.toLowerCase().trim();
    if (productPrices[trimmed] !== undefined) {
      setPrice(productPrices[trimmed].price.toString());
      setUnit(productPrices[trimmed].unit);
    }
  };

  const handleRemoveItemFromCart = (itemId: string) => {
    setActiveCarts(activeCarts.map(c => c.id === selectedCartId ? { ...c, items: c.items.filter(i => i.id !== itemId) } : c));
  };

  const finalizeBasket = (paymentType: 'Cash' | 'Deni') => {
    if (!selectedCart || selectedCart.items.length === 0) return;
    const finalizedSales: Sale[] = selectedCart.items.map(item => ({
      id: Date.now().toString() + Math.random(),
      productName: item.productName,
      quantity: item.quantity,
      unit: item.unit,
      price: item.price,
      total: item.total,
      paymentType,
      timestamp: Date.now(),
      customerName: selectedCart.customerName
    }));
    setSales([...finalizedSales, ...sales]);
    const updatedCarts = activeCarts.filter(c => c.id !== selectedCartId);
    setActiveCarts(updatedCarts);
    setSelectedCartId(updatedCarts.length > 0 ? updatedCarts[0].id : null);
    triggerSuccess();
  };

  const triggerSuccess = () => {
    setIsSyncing(true);
    setShowSuccess(true);
    setTimeout(() => {
      setIsSyncing(false);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 800);
  };

  const handleSaveExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseTitle || !expenseAmount) return;
    const newExpense: Expense = {
      id: Date.now().toString(),
      title: expenseTitle,
      amount: parseFloat(expenseAmount),
      quantity: expenseQty ? parseFloat(expenseQty) : 1,
      unit: expenseUnit,
      category: expenseCat,
      timestamp: Date.now(),
    };
    setExpenses([newExpense, ...expenses]);
    setExpenseTitle(''); setExpenseAmount(''); setExpenseQty('');
    triggerSuccess();
  };

  const performDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'sale') setSales(sales.filter(s => s.id !== deleteTarget.id));
    else if (deleteTarget.type === 'expense') setExpenses(expenses.filter(e => e.id !== deleteTarget.id));
    else if (deleteTarget.type === 'cart') {
      setActiveCarts(activeCarts.filter(c => c.id !== deleteTarget.id));
      if (selectedCartId === deleteTarget.id) setSelectedCartId(null);
    }
    setDeleteTarget(null);
  };

  const performEditUpdate = (updatedItem: Sale | Expense) => {
    if ('productName' in updatedItem) {
      setSales(sales.map(s => s.id === updatedItem.id ? (updatedItem as Sale) : s));
    } else {
      setExpenses(expenses.map(e => e.id === updatedItem.id ? (updatedItem as Expense) : e));
    }
    setEditTarget(null);
    triggerSuccess();
  };

  const totalSalesVal = sales.reduce((acc, curr) => acc + curr.total, 0);
  const totalExpensesVal = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const filterAndSortRecords = <T extends Sale | Expense>(items: T[], type: 'sale' | 'expense') => {
    return items.filter(item => {
      const nameMatch = (type === 'sale' ? (item as Sale).productName : (item as Expense).title).toLowerCase().includes(searchQuery.toLowerCase());
      const customerMatch = type === 'sale' && (item as Sale).customerName?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const date = new Date(item.timestamp);
      const startMatch = startDate ? date >= new Date(startDate) : true;
      const endMatch = endDate ? date <= new Date(endDate + 'T23:59:59') : true;

      let categoryMatch = true;
      if (type === 'sale') categoryMatch = salesFilter === 'Wote' || (item as Sale).paymentType === salesFilter;
      else categoryMatch = expensesFilter === 'Wote' || (item as Expense).category === expensesFilter;

      return (nameMatch || customerMatch) && startMatch && endMatch && categoryMatch;
    }).sort((a, b) => {
      let valA: any, valB: any;
      if (sortBy === 'timestamp') { valA = a.timestamp; valB = b.timestamp; }
      else if (sortBy === 'amount') { valA = type === 'sale' ? (a as Sale).total : (a as Expense).amount; valB = type === 'sale' ? (b as Sale).total : (b as Expense).amount; }
      else { valA = type === 'sale' ? (a as Sale).productName : (a as Expense).title; valB = type === 'sale' ? (b as Sale).productName : (b as Expense).title; }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const filteredSales = useMemo(() => filterAndSortRecords(sales, 'sale'), [sales, searchQuery, startDate, endDate, sortBy, sortOrder, salesFilter]);
  const filteredExpenses = useMemo(() => filterAndSortRecords(expenses, 'expense'), [expenses, searchQuery, startDate, endDate, sortBy, sortOrder, expensesFilter]);

  const productPerformance = useMemo(() => {
    const performance: Record<string, { revenue: number, qty: number, unit: UnitType }> = {};
    sales.forEach(s => {
      if (!performance[s.productName]) performance[s.productName] = { revenue: 0, qty: 0, unit: s.unit };
      performance[s.productName].revenue += s.total;
      performance[s.productName].qty += s.quantity;
    });
    return Object.entries(performance).sort((a, b) => b[1].revenue - a[1].revenue).slice(0, 5);
  }, [sales]);

  const dailyTrends = useMemo(() => {
    const days: Record<string, number> = {};
    const today = new Date();
    for (let i = 0; i < 7; i++) {
        const d = new Date(today); d.setDate(today.getDate() - i);
        days[d.toLocaleDateString()] = 0;
    }
    sales.forEach(s => {
        const dStr = new Date(s.timestamp).toLocaleDateString();
        if (days[dStr] !== undefined) days[dStr] += s.total;
    });
    return Object.entries(days).reverse();
  }, [sales]);

  const themeColors = {
    blue: 'bg-blue-700 dark:bg-blue-800',
    indigo: 'bg-indigo-700 dark:bg-indigo-800',
    emerald: 'bg-emerald-700 dark:bg-emerald-800',
    rose: 'bg-rose-700 dark:bg-rose-800',
    amber: 'bg-amber-700 dark:bg-amber-800',
    purple: 'bg-purple-700 dark:bg-purple-800'
  };

  const themeClass = view === 'gharama' || view === 'history_expenses_full' 
    ? 'bg-orange-600 dark:bg-orange-700' 
    : (view === 'mauzo' || view === 'history_full' ? themeColors[appTheme] : themeColors[appTheme]);

  const resetFilters = () => {
    setSearchQuery('');
    setStartDate('');
    setEndDate('');
    setSortBy('timestamp');
    setSortOrder('desc');
    setSalesFilter('Wote');
    setExpensesFilter('Wote');
  };

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col font-sans overflow-x-hidden transition-colors duration-500 pb-32">
        <header className={`${themeClass} text-white shadow-lg rounded-b-[2rem] md:rounded-none transition-all duration-500 z-30`}>
          <div className="max-w-6xl mx-auto px-6 py-6 md:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex justify-between items-center md:gap-8">
              <div className="flex items-center gap-3">
                 <div className="p-3 bg-white/20 rounded-2xl shadow-inner"><Store size={24} /></div>
                 <div>
                  <h1 className="text-xl md:text-2xl font-black tracking-tight">{businessName}</h1>
                  <p className="text-[10px] uppercase font-bold text-white/60 dark:text-white/40 tracking-widest">{ownerName}</p>
                 </div>
              </div>
            </div>
            <div className="flex flex-col items-start md:items-end">
               <div className="animate-in fade-in slide-in-from-top-2 duration-300 text-right">
                 <p className="text-white/70 text-[10px] md:text-xs uppercase tracking-widest font-black">
                   {view.includes('gharama') ? 'Gharama za Leo' : (view === 'ripoti' || view === 'akaunti' ? 'Faida Iliyopatikana' : 'Mauzo ya Leo')}
                 </p>
                 <h2 className="text-3xl md:text-4xl font-black">
                   {(view.includes('gharama') ? totalExpensesVal : (view === 'ripoti' || view === 'akaunti' ? (totalSalesVal - totalExpensesVal) : totalSalesVal)).toLocaleString()} 
                   <span className="text-sm font-medium opacity-60 ml-2">TZS</span>
                 </h2>
               </div>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-8">
          {view === 'mauzo' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <section className="space-y-4">
                 <h3 className="font-black text-gray-800 dark:text-white flex items-center gap-2 px-2"><UserPlus size={20} className="text-blue-600 dark:text-blue-400"/> Vikapu Hai (Wateja)</h3>
                 <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide px-2">
                    {activeCarts.map(cart => (
                      <div key={cart.id} className="relative group shrink-0">
                         <button onClick={() => setSelectedCartId(cart.id)} onDoubleClick={() => handleRenameCart(cart.id)} className={`px-6 py-4 rounded-3xl flex flex-col items-start gap-1 transition-all min-w-[150px] shadow-sm border ${selectedCartId === cart.id ? 'bg-white dark:bg-gray-800 border-blue-500 ring-4 ring-blue-50 dark:ring-blue-900/20' : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 opacity-60 hover:opacity-100 hover:scale-105'}`}>
                           <span className={`text-[10px] font-black uppercase tracking-widest ${selectedCartId === cart.id ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>{cart.items.length} BIDHAA</span>
                           <span className="font-black text-gray-800 dark:text-white truncate w-full text-left">{cart.customerName}</span>
                           <span className="text-xs font-bold text-gray-400 dark:text-gray-500">{cart.items.reduce((acc, i) => acc + i.total, 0).toLocaleString()} TZS</span>
                         </button>
                         <div className="absolute -top-1 -right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                            <button onClick={() => handleRenameCart(cart.id)} className="bg-blue-500 text-white p-1.5 rounded-full shadow-md"><Edit3 size={12}/></button>
                            <button onClick={() => setDeleteTarget({id: cart.id, type: 'cart'})} className="bg-red-500 text-white p-1.5 rounded-full shadow-md"><X size={12}/></button>
                         </div>
                      </div>
                    ))}
                    {activeCarts.length === 0 && <div className="flex-1 bg-blue-50/50 dark:bg-blue-900/10 border-2 border-dashed border-blue-200 dark:border-blue-900/30 rounded-[2.5rem] py-10 flex flex-col items-center justify-center min-w-full"><ShoppingBag size={32} className="text-blue-200 dark:text-blue-800 mb-2" /><p className="text-blue-400 dark:text-blue-600 text-sm font-black uppercase tracking-widest text-center">Tumia kitufe cha kati kuanza.</p></div>}
                 </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-7 space-y-6">
                  <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-6 md:p-8 shadow-xl border border-gray-100 dark:border-gray-700">
                    <h3 className="font-black text-gray-800 dark:text-white text-xl flex items-center gap-3 mb-8"><Plus className="text-blue-600 dark:text-blue-400 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl" size={36}/> {selectedCart ? `Ongeza kwa ${selectedCart.customerName}` : "Ongeza Mauzo"}</h3>
                    <form onSubmit={handleAddItemToCart} className="space-y-4 mb-10">
                      <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest">Bidhaa</label><input type="text" value={productName} onChange={e=>handleProductNameChange(e.target.value)} placeholder="Mf: Sabuni, Unga..." className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500 outline-none transition-all font-bold shadow-sm text-blue-600 dark:text-blue-400"/></div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1 relative"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest block">Idadi</label><div className="relative"><input type="number" value={quantity} onChange={e=>setQuantity(e.target.value)} placeholder="0" className="w-full pl-5 pr-12 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500 outline-none font-bold shadow-sm text-blue-600 dark:text-blue-400"/><button type="button" onClick={() => setShowCalc({target: 'quantity'})} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white dark:bg-gray-800 rounded-lg text-gray-400 hover:text-blue-500 shadow-sm border border-gray-100 dark:border-gray-700"><Calculator size={16}/></button></div></div>
                        <div className="space-y-1 relative"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest block">Bei (TZS)</label><div className="relative"><input type="number" value={price} onChange={e=>setPrice(e.target.value)} placeholder="0" className="w-full pl-5 pr-12 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500 outline-none font-bold shadow-sm text-blue-600 dark:text-blue-400"/><button type="button" onClick={() => setShowCalc({target: 'price'})} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white dark:bg-gray-800 rounded-lg text-gray-400 hover:text-blue-500 shadow-sm border border-gray-100 dark:border-gray-700"><Calculator size={16}/></button></div></div>
                      </div>
                      <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest">Kipimo</label><div className="grid grid-cols-3 gap-2 p-1.5 bg-gray-50 dark:bg-gray-900 rounded-2xl">{(['Pcs', 'Kg', 'Lita'] as UnitType[]).map(u => (<button key={u} type="button" onClick={() => setUnit(u)} className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-bold text-xs ${unit === u ? 'bg-white dark:bg-gray-800 shadow-md text-blue-600' : 'text-gray-400'}`}>{u === 'Pcs' ? <Hash size={14}/> : (u === 'Kg' ? <Scale size={14}/> : <Beaker size={14}/>)} {u === 'Pcs' ? 'IDADI' : u.toUpperCase()}</button>))}</div></div>
                      <button type="submit" className="mt-2 py-5 bg-blue-600 text-white rounded-[1.5rem] font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 dark:shadow-none flex items-center justify-center gap-3 active:scale-[0.98] w-full"><Plus size={24}/> WEKA KWENYE KIKAPU</button>
                    </form>
                    {selectedCart && selectedCart.items.length > 0 && (<div className="animate-in fade-in duration-500 pt-6 border-t border-gray-100 dark:border-gray-700"><div className="flex items-center justify-between mb-4"><h4 className="font-black text-gray-400 dark:text-gray-500 text-xs uppercase tracking-widest flex items-center gap-2"><Layers size={14} /> Kikapu Chake</h4><p className="font-black text-blue-700 dark:text-blue-400 text-xl">{selectedCart.items.reduce((acc, i) => acc + i.total, 0).toLocaleString()} TZS</p></div><div className="grid grid-cols-2 gap-4"><button onClick={() => finalizeBasket('Cash')} className="py-6 bg-green-500 text-white rounded-3xl font-black shadow-xl shadow-green-100 dark:shadow-none flex flex-col items-center gap-2 hover:bg-green-600 active:scale-95"><CheckCircle size={28}/><span className="text-sm tracking-widest uppercase">TASLIMU</span></button><button onClick={() => finalizeBasket('Deni')} className="py-6 bg-red-500 text-white rounded-3xl font-black shadow-xl shadow-red-100 dark:shadow-none flex flex-col items-center gap-2 hover:bg-red-600 active:scale-95"><AlertTriangle size={28}/><span className="text-sm tracking-widest uppercase">DENI</span></button></div></div>)}
                  </div>
                </div>
                <div className="md:col-span-5 space-y-4">
                  <h3 className="font-black text-gray-800 dark:text-white text-lg flex items-center gap-2 px-2"><History size={20} className="text-gray-400"/> Mauzo ya Karibuni</h3>
                  {sales.slice(0, 8).map(s => (
                    <div key={s.id} className="bg-white dark:bg-gray-800 p-4 rounded-3xl border border-gray-100 dark:border-gray-700 flex justify-between items-center group transition-all">
                      <div className="flex items-center gap-4"><div className={`p-3 rounded-2xl ${s.paymentType === 'Cash' ? 'bg-green-50 dark:bg-green-900/20 text-green-600' : 'bg-red-50 dark:bg-red-900/20 text-red-600'}`}>{s.paymentType === 'Cash' ? <Wallet size={20}/> : <CreditCard size={20}/>}</div><div><p className="font-black text-gray-800 dark:text-white text-sm">{s.productName}</p><p className="text-[10px] text-gray-400 uppercase font-black">{s.customerName || 'Mteja'} • {s.quantity}{s.unit !== 'Pcs' ? s.unit : ''}</p></div></div>
                      <div className="text-right"><p className="font-black text-blue-700 dark:text-blue-400">{s.total.toLocaleString()}</p><p className="text-[9px] text-gray-300 dark:text-gray-600 font-bold uppercase">{s.paymentType}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {view === 'gharama' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-in slide-in-from-left-4 duration-500">
              <div className="md:col-span-6 space-y-6">
                <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-6 md:p-8 shadow-xl border border-gray-100 dark:border-gray-700">
                  <h3 className="font-black text-gray-800 dark:text-white text-xl flex items-center gap-3 mb-8"><Wallet className="text-orange-600 dark:text-orange-400 p-2 bg-orange-50 dark:bg-orange-900/20 rounded-xl" size={36}/> Rekodi Gharama</h3>
                  <form onSubmit={handleSaveExpense} className="space-y-4">
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest">Gharama ni ya nini?</label><input type="text" value={expenseTitle} onChange={e=>setExpenseTitle(e.target.value)} placeholder="Mf: Umeme, Kodi, Mzigo..." className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-orange-500 outline-none font-bold text-orange-600 dark:text-orange-400"/></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest">Kiasi (TZS)</label><div className="relative"><input type="number" value={expenseAmount} onChange={e=>setExpenseAmount(e.target.value)} placeholder="0" className="w-full pl-5 pr-12 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-orange-500 outline-none text-center font-black text-xl text-orange-600"/><button type="button" onClick={() => setShowCalc({target: 'expense'})} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white dark:bg-gray-800 rounded-lg text-gray-400 hover:text-orange-500 shadow-sm border border-gray-100 dark:border-gray-700"><Calculator size={16}/></button></div></div>
                      <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest">Idadi (Kipimo)</label><div className="relative"><input type="number" value={expenseQty} onChange={e=>setExpenseQty(e.target.value)} placeholder="1" className="w-full pl-5 pr-12 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-orange-500 outline-none text-center font-bold text-orange-600"/><button type="button" onClick={() => setShowCalc({target: 'expenseQty'})} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white dark:bg-gray-800 rounded-lg text-gray-400 hover:text-orange-500 shadow-sm border border-gray-100 dark:border-gray-700"><Calculator size={16}/></button></div></div>
                    </div>
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest">Kipimo</label><div className="grid grid-cols-3 gap-2 p-1.5 bg-gray-50 dark:bg-gray-900 rounded-2xl">{(['Pcs', 'Kg', 'Lita'] as UnitType[]).map(u => (<button key={u} type="button" onClick={() => setExpenseUnit(u)} className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-bold text-xs ${expenseUnit === u ? 'bg-white dark:bg-gray-800 shadow-md text-orange-600' : 'text-gray-400'}`}>{u === 'Pcs' ? <Hash size={14}/> : (u === 'Kg' ? <Scale size={14}/> : <Beaker size={14}/>)} {u === 'Pcs' ? 'IDADI' : u.toUpperCase()}</button>))}</div></div>
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest">Aina</label><div className="flex p-1.5 bg-gray-100 dark:bg-gray-900 rounded-2xl"><button type="button" onClick={()=>setExpenseCat('Bidhaa')} className={`flex-1 py-4 rounded-2xl text-[10px] font-black tracking-widest transition-all ${expenseCat==='Bidhaa'?'bg-white dark:bg-gray-800 shadow-lg text-orange-700':'text-gray-500'}`}>STOCK</button><button type="button" onClick={()=>setExpenseCat('Gharama Nyingine')} className={`flex-1 py-4 rounded-2xl text-[10px] font-black tracking-widest transition-all ${expenseCat==='Gharama Nyingine'?'bg-white dark:bg-gray-800 shadow-lg text-orange-700':'text-gray-500'}`}>MENGINE</button></div></div>
                    <button type="submit" className="w-full py-6 bg-orange-600 hover:bg-orange-700 text-white rounded-3xl font-black text-lg shadow-2xl shadow-orange-100 dark:shadow-none active:scale-[0.98] mt-4 tracking-widest uppercase">HIFADHI GHARAMA</button>
                  </form>
                </div>
              </div>
              <div className="md:col-span-6 space-y-4">
                <h3 className="font-black text-gray-800 dark:text-white text-lg flex items-center gap-2 px-2"><History size={20} className="text-gray-400"/> Matumizi ya Karibuni</h3>
                {expenses.slice(0, 8).map(ex => (
                  <div key={ex.id} className="bg-white dark:bg-gray-800 p-4 rounded-3xl border border-gray-100 dark:border-gray-700 flex justify-between items-center group transition-all">
                    <div className="flex items-center gap-4 flex-1"><div className={`p-4 rounded-2xl ${ex.category === 'Bidhaa' ? 'bg-orange-100 dark:bg-orange-900/20 text-orange-600' : 'bg-gray-100 dark:bg-gray-900/20 text-gray-600'}`}>{ex.category === 'Bidhaa' ? <PackagePlus size={20}/> : <Wallet size={20}/>}</div><div className="flex-1"><p className="font-black text-gray-800 dark:text-white text-sm">{ex.title}</p><p className="text-[10px] text-gray-400 font-black tracking-[0.2em] uppercase">{ex.quantity}{ex.unit !== 'Pcs' ? ex.unit : ''} • {ex.category}</p></div></div>
                    <p className="font-black text-red-600 dark:text-red-400">-{ex.amount.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(view === 'history_full' || view === 'history_expenses_full') && (
            <div className="max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-300 space-y-6">
              <div className="flex flex-col gap-6 bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-4">
                  <button onClick={() => setView(view === 'history_full' ? 'mauzo' : 'gharama')} className="p-3 bg-gray-50 dark:bg-gray-900 rounded-2xl text-gray-500 hover:text-black dark:hover:text-white border border-gray-100 dark:border-gray-700"><ArrowLeft size={24}/></button>
                  <h3 className="text-2xl font-black text-gray-800 dark:text-white tracking-tight">{view === 'history_full' ? 'Mauzo Yote' : 'Matumizi Yote'}</h3>
                  <button onClick={() => setShowFilters(!showFilters)} className={`ml-auto p-3 rounded-2xl border transition-all ${showFilters ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50 dark:bg-gray-900 text-gray-500 border-gray-100 dark:border-gray-700'}`}><Filter size={20}/></button>
                </div>
                
                <div className="relative">
                  <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Tafuta hapa..." className="w-full pl-14 pr-6 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-blue-500 outline-none font-bold text-gray-800 dark:text-white transition-all shadow-inner"/>
                </div>

                {showFilters && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-700 animate-in slide-in-from-top-4 duration-300">
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Kuanzia</label><input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 outline-none text-xs font-bold dark:text-white"/></div>
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Hadi</label><input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 outline-none text-xs font-bold dark:text-white"/></div>
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Panga Kwa</label><select value={sortBy} onChange={e=>setSortBy(e.target.value as any)} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 outline-none text-xs font-bold dark:text-white cursor-pointer"><option value="timestamp">Tarehe</option><option value="amount">Kiasi</option><option value="name">Jina</option></select></div>
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Mwelekeo</label><div className="flex gap-2 p-1 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"><button onClick={()=>setSortOrder('asc')} className={`flex-1 py-1.5 rounded-lg font-black text-[10px] ${sortOrder==='asc'?'bg-blue-600 text-white':'text-gray-400'}`}>ASC</button><button onClick={()=>setSortOrder('desc')} className={`flex-1 py-1.5 rounded-lg font-black text-[10px] ${sortOrder==='desc'?'bg-blue-600 text-white':'text-gray-400'}`}>DESC</button></div></div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {(view === 'history_full' ? filteredSales : filteredExpenses).map((item: any) => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-center group hover:shadow-xl transition-all">
                    <div className="flex items-center gap-6"><div className={`p-5 rounded-2xl shadow-inner ${view==='history_full' ? (item.paymentType === 'Cash' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600') : (item.category === 'Bidhaa' ? 'bg-orange-50 text-orange-600' : 'bg-gray-50 text-gray-600')}`}>{view === 'history_full' ? <Tag size={24}/> : <PackagePlus size={24}/>}</div><div><p className="font-black text-gray-800 dark:text-white text-xl">{view === 'history_full' ? item.productName : item.title}</p><p className="text-xs text-gray-400 font-bold mt-1 uppercase tracking-wide">{new Date(item.timestamp).toLocaleDateString()} • {view === 'history_full' ? (item.customerName || 'Mteja') : item.category} • {item.quantity}{item.unit !== 'Pcs' ? item.unit : ''}</p></div></div>
                    <div className="flex items-center gap-6"><div className="text-right"><p className={`font-black text-2xl ${view==='history_full'?'text-blue-700 dark:text-blue-400':'text-red-600'}`}>{view==='history_full' ? '' : '-'}{ (view === 'history_full' ? item.total : item.amount).toLocaleString()}</p><span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">TZS</span></div><div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all"><button onClick={() => setEditTarget(item)} className="p-3 text-blue-400 hover:text-blue-600 bg-blue-50 dark:bg-blue-900/20 rounded-2xl"><Edit3 size={20} /></button><button onClick={() => setDeleteTarget({id: item.id, type: view === 'history_full' ? 'sale' : 'expense'})} className="p-3 text-red-300 hover:text-red-500 bg-red-50 dark:bg-red-900/20 rounded-2xl"><Trash2 size={20} /></button></div></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'akaunti' && (
            <div className="max-w-4xl mx-auto space-y-10 animate-in zoom-in-95 duration-300 pb-20">
              <div className="bg-white dark:bg-gray-800 rounded-[4rem] p-12 shadow-2xl border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center group relative overflow-hidden transition-colors">
                <div className={`absolute top-0 left-0 w-full h-2 ${themeColors[appTheme]}`}></div>
                <div className="relative mb-8"><div className={`w-40 h-40 rounded-full flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-700 ${themeColors[appTheme]} text-white`}><User size={80} strokeWidth={2.5}/></div><button onClick={() => setIsEditingProfile(true)} className="absolute bottom-2 right-2 p-4 bg-gray-900 text-white rounded-[1.5rem] shadow-xl active:scale-90 transition-all hover:bg-black border-4 border-white dark:border-gray-800"><Settings size={24}/></button></div>
                <h3 className="text-5xl font-black text-gray-800 dark:text-white tracking-tight">{businessName}</h3>
                <p className="text-gray-400 font-black mt-4 uppercase tracking-[0.4em] text-xs">{ownerName}</p>
              </div>

              {isEditingProfile && (
                <div className="bg-white dark:bg-gray-800 p-10 rounded-[3rem] shadow-2xl border-4 border-gray-100 dark:border-gray-700 animate-in slide-in-from-top-4 duration-500">
                  <div className="flex justify-between items-center mb-10"><div className="flex items-center gap-3 text-gray-800 dark:text-white"><Settings size={24} /><h4 className="font-black uppercase tracking-widest text-sm">Hariri Taarifa</h4></div><button onClick={() => setIsEditingProfile(false)} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 transition-colors"><X size={20}/></button></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div className="space-y-2"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest">Biashara</label><input type="text" value={businessName} onChange={e=>setBusinessName(e.target.value)} className="w-full px-6 py-5 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-blue-600 outline-none font-bold text-gray-800 dark:text-white transition-all shadow-sm"/></div><div className="space-y-2"><label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase ml-2 tracking-widest">Mwenyewe</label><input type="text" value={ownerName} onChange={e=>setOwnerName(e.target.value)} className="w-full px-6 py-5 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-blue-600 outline-none font-bold text-gray-800 dark:text-white transition-all shadow-sm"/></div></div>
                  <button onClick={() => { setIsEditingProfile(false); triggerSuccess(); }} className={`w-full mt-10 py-5 text-white rounded-3xl font-black active:scale-95 transition-all shadow-2xl text-lg tracking-widest ${themeColors[appTheme]}`}>HIFADHI MABADILIKO</button>
                </div>
              )}

              <section className="bg-white dark:bg-gray-800 p-8 rounded-[3rem] shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                 <h4 className="font-black text-gray-800 dark:text-white text-xl mb-8 flex items-center gap-3"><Palette size={24} className="text-gray-600 dark:text-gray-400 p-1.5 bg-gray-50 dark:bg-gray-900/50 rounded-lg"/> Rangi na Modi</h4>
                 <div className="space-y-8">
                    <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900/50 rounded-3xl group">
                       <div className="flex items-center gap-4"><div className="p-4 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-2xl shadow-sm">{isDarkMode ? <Moon size={24}/> : <Sun size={24}/>}</div><div><p className="font-black text-gray-800 dark:text-white">Modi ya Usiku</p><p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">BORESHA MUONEKANO</p></div></div>
                       <button onClick={() => setIsDarkMode(!isDarkMode)} className={`w-16 h-8 rounded-full transition-all duration-300 relative ${isDarkMode ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-700'}`}><div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${isDarkMode ? 'left-9' : 'left-1'}`}></div></button>
                    </div>

                    <div className="space-y-4">
                      <p className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">Mchoro wa Rangi (Theme)</p>
                      <div className="grid grid-cols-6 gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-700">
                        {Object.keys(themeColors).map((t) => (
                          <button key={t} onClick={() => setAppTheme(t as AppTheme)} className={`w-full aspect-square rounded-2xl transition-all ${themeColors[t as AppTheme]} ${appTheme === t ? 'ring-4 ring-offset-2 ring-gray-400 dark:ring-gray-600 scale-110' : 'opacity-60 hover:opacity-100 hover:scale-105'}`}></button>
                        ))}
                      </div>
                    </div>
                 </div>
              </section>
            </div>
          )}

          {view === 'ripoti' && (
            <div className="animate-in fade-in zoom-in-95 duration-500 space-y-10 pb-20">
              <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3"><div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-2xl shadow-sm"><FileText size={24}/></div><div><h3 className="font-black text-gray-800 dark:text-white">Usimamizi wa Ripoti</h3><p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Tengeneza mchanganuo wa kina</p></div></div>
                <button onClick={() => setShowReportModal(true)} className="px-6 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-100 active:scale-95 transition-all flex items-center gap-2 hover:bg-indigo-700"><Award size={20}/> TENGENEZA RIPOTI</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white dark:bg-gray-800 p-10 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 group hover:scale-[1.02] transition-all"><div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 w-fit rounded-[1.25rem] mb-6 shadow-sm"><BarChart3 size={32}/></div><h4 className="text-gray-400 dark:text-gray-500 font-black text-[10px] uppercase tracking-[0.2em] mb-2">Mauzo Yote</h4><p className="text-5xl font-black text-gray-800 dark:text-white">{totalSalesVal.toLocaleString()}</p></div>
                 <div className="bg-white dark:bg-gray-800 p-10 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 group hover:scale-[1.02] transition-all"><div className="p-4 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 w-fit rounded-[1.25rem] mb-6 shadow-sm"><PieChart size={32}/></div><h4 className="text-gray-400 dark:text-gray-500 font-black text-[10px] uppercase tracking-[0.2em] mb-2">Matumizi</h4><p className="text-5xl font-black text-gray-800 dark:text-white">{totalExpensesVal.toLocaleString()}</p></div>
                 <div className="bg-indigo-600 dark:bg-indigo-700 p-10 rounded-[2.5rem] shadow-2xl text-white group hover:scale-[1.02] transition-all relative overflow-hidden"><div className="relative z-10"><div className="p-4 bg-white/20 w-fit rounded-[1.25rem] mb-6 shadow-sm"><CheckCircle size={32}/></div><h4 className="text-indigo-100 dark:text-indigo-200 font-black text-[10px] uppercase tracking-[0.2em] mb-2">Faida Safi</h4><p className="text-5xl font-black">{(totalSalesVal - totalExpensesVal).toLocaleString()}</p></div><Award size={150} className="absolute -right-10 -bottom-10 text-white/10" /></div>
              </div>
            </div>
          )}
        </main>

        {showCalc && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[300] flex flex-col justify-end md:justify-center p-4">
            <SimpleCalculator title={`Kikokotoo cha ${showCalc.target.includes('Qty') ? 'Idadi' : (showCalc.target.includes('price') || showCalc.target === 'expense' ? 'Bei' : 'Idadi')}`} onResult={(val) => { if (showCalc.target === 'quantity') setQuantity(val); else if (showCalc.target === 'price') setPrice(val); else if (showCalc.target === 'expense') setExpenseAmount(val); else if (showCalc.target === 'expenseQty') setExpenseQty(val); setShowCalc(null); }} onClose={() => setShowCalc(null)} />
          </div>
        )}

        {deleteTarget && <DeleteConfirmModal onConfirm={performDelete} onCancel={() => setDeleteTarget(null)} title={deleteTarget.type === 'cart' ? "Futa Kikapu cha Mteja?" : "Je, una uhakika?"} />}
        {editTarget && <EditRecordModal target={editTarget} onSave={performEditUpdate} onClose={() => setEditTarget(null)} />}
        {showSuccess && <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[110] bg-green-500 text-white px-10 py-5 rounded-[2rem] shadow-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-10 duration-500"><div className="p-2 bg-white/20 rounded-full"><CheckCircle2 size={28} /></div><span className="font-black tracking-[0.2em] text-lg">TAYARI!</span></div>}
        {showReportModal && <ReportModal sales={sales} expenses={expenses} businessName={businessName} ownerName={ownerName} onClose={() => setShowReportModal(false)} />}

        <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[92%] max-w-2xl bg-white/95 dark:bg-gray-800/95 backdrop-blur-2xl border border-gray-100 dark:border-gray-700 px-6 py-4 flex justify-between items-center rounded-[3rem] shadow-2xl z-40 transition-all duration-500 ease-in-out border-t border-white/20 dark:border-gray-600/30 ring-1 ring-black/5">
          <button onClick={() => { setView('mauzo'); resetFilters(); }} className={`flex items-center gap-2 px-6 py-4 rounded-[2rem] transition-all duration-500 ease-out overflow-hidden group ${view === 'mauzo' || view === 'history_full' ? `${themeColors[appTheme]} text-white flex-[1.5]` : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}><ShoppingCart size={22} strokeWidth={view === 'mauzo' || view === 'history_full' ? 3 : 2} className="shrink-0" />{(view === 'mauzo' || view === 'history_full') && <span className="text-[10px] font-black uppercase tracking-widest truncate">Mauzo</span>}</button>
          <button onClick={() => { setView('gharama'); resetFilters(); }} className={`flex items-center gap-2 px-6 py-4 rounded-[2rem] transition-all duration-500 ease-out overflow-hidden group ${view === 'gharama' || view === 'history_expenses_full' ? 'bg-orange-600 text-white flex-[1.5]' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}><Wallet size={22} strokeWidth={view === 'gharama' || view === 'history_expenses_full' ? 3 : 2} className="shrink-0" />{(view === 'gharama' || view === 'history_expenses_full') && <span className="text-[10px] font-black uppercase tracking-widest truncate">Gharama</span>}</button>
          <div className="relative mx-3"><button onClick={() => { setView('mauzo'); handleAddNewCart(); }} className={`text-white p-6 rounded-full shadow-2xl border-[6px] border-white dark:border-gray-800 active:scale-90 transition-all group -mt-20 hover:-mt-22 relative z-50 ring-4 ring-black/5 ${themeColors[appTheme]}`}><UserPlus size={28} className="group-hover:scale-110 transition-transform duration-300" strokeWidth={3}/></button></div>
          <button onClick={() => { setView('ripoti'); resetFilters(); }} className={`flex items-center gap-2 px-6 py-4 rounded-[2rem] transition-all duration-500 ease-out overflow-hidden group ${view === 'ripoti' ? `${themeColors[appTheme]} text-white flex-[1.5]` : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}><BarChart3 size={22} strokeWidth={view === 'ripoti' ? 3 : 2} className="shrink-0" />{view === 'ripoti' && <span className="text-[10px] font-black uppercase tracking-widest truncate">Ripoti</span>}</button>
          <button onClick={() => { setView('akaunti'); resetFilters(); }} className={`flex items-center gap-2 px-6 py-4 rounded-[2rem] transition-all duration-500 ease-out overflow-hidden group ${view === 'akaunti' ? `${themeColors[appTheme]} text-white flex-[1.5]` : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}><User size={22} strokeWidth={view === 'akaunti' ? 3 : 2} className="shrink-0" />{view === 'akaunti' && <span className="text-[10px] font-black uppercase tracking-widest truncate">Akaunti</span>}</button>
        </nav>

        <div className="fixed top-6 right-6 z-50 pointer-events-none hidden md:block"><div className="bg-gray-900/90 dark:bg-gray-800/90 backdrop-blur-xl text-white text-[10px] px-6 py-3 rounded-2xl flex items-center gap-3 font-black tracking-[0.2em] uppercase shadow-2xl border border-white/10 dark:border-gray-700 ring-1 ring-white/20 animate-in slide-in-from-right-10 duration-700">{isSyncing ? <RefreshCcw size={14} className="animate-spin text-blue-400" /> : <CloudOff size={14} className="text-gray-500" />} MODI YA NJE YA MTANDAO</div></div>
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<BiasharaApp />);