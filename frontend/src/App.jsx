import React, { useState } from 'react';
import { 
  Camera, Sparkles, ChefHat, Leaf, TrendingDown, Clock, Heart, 
  Github, Upload, Loader2, ArrowRight, Search, Check, X, 
  Globe, Server, Code, User
} from 'lucide-react';

// --- DATA DUMMY (Backup jika backend mati) ---
const MOCK_RECIPES = [
  {
    id: 1,
    title: 'Spinach & Cheese Omelette',
    cookTime: '15 min',
    calories: '320 cal',
    ingredients: ['Eggs', 'Spinach', 'Cheddar Cheese', 'Butter'],
    difficulty: 'Easy',
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState('home'); 
  const [detectedIngredients, setDetectedIngredients] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [recipes, setRecipes] = useState([]);

  // --- FUNGSI SCAN (LIVE BACKEND) ---
  const handleScan = async (fileToUpload) => {
    if (!fileToUpload) return;

    setIsScanning(true);

    const formData = new FormData();
    formData.append('image', fileToUpload);

    try {
      // Tembak ke Backend Flask
      const response = await fetch('http://127.0.0.1:5000/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.error) {
        console.error("Backend Details:", data.details);
        alert(`Backend Error: ${data.error}\n\nCek terminal Python.`);
        setIsScanning(false);
        return;
      }

      if (data.detectedIngredients && data.recipes) {
        setDetectedIngredients(data.detectedIngredients);
        setRecipes(data.recipes);
        setCurrentView('recipes');
      } else {
        alert("AI tidak menemukan bahan makanan. Coba foto lain.");
      }

    } catch (error) {
      console.error("Connection Error:", error);
      alert("Gagal koneksi ke Backend! Pastikan terminal 'python app.py' jalan.");
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white selection:bg-emerald-100">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <button onClick={() => setCurrentView('home')} className="flex items-center gap-2 hover:opacity-80 transition-opacity group">
              <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-lg shadow-emerald-200 group-hover:scale-110 transition-transform">
                <Leaf size={20} fill="currentColor" />
              </div>
              <span className="text-xl font-bold text-emerald-950 tracking-tight">EcoPantry</span>
            </button>
            <div className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-full border border-slate-200/50">
              {['home', 'scanner', 'about'].map((view) => (
                <button
                  key={view}
                  onClick={() => setCurrentView(view)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold capitalize transition-all duration-300 ${
                    currentView === view ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-emerald-600 hover:bg-white/50'
                  }`}
                >
                  {view}
                </button>
              ))}
            </div>
            <button onClick={() => setCurrentView('scanner')} className="bg-emerald-600 text-white hover:bg-emerald-700 px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5">
              Launch App
            </button>
          </div>
        </div>
      </nav>

      {/* --- CONTENT ROUTER --- */}
      <div className="pt-16">
        {currentView === 'home' && <HomeView setCurrentView={setCurrentView} />}
        {currentView === 'scanner' && <ScannerView isScanning={isScanning} onScan={handleScan} />}
        {currentView === 'recipes' && <RecipesView recipes={recipes} ingredients={detectedIngredients} setCurrentView={setCurrentView} />}
        {currentView === 'about' && <AboutView setCurrentView={setCurrentView} />}
      </div>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 text-white py-16 mt-20 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 mb-12 sm:grid-cols-4">
            <div className="sm:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-emerald-500 p-1.5 rounded-lg text-slate-950"><Leaf size={18} fill="currentColor"/></div>
                <span className="text-xl font-bold text-white">EcoPantry</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">Empowering kitchens worldwide to reduce food waste through intelligent AI technology.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Product</h4>
              <nav className="flex flex-col gap-3 text-sm text-slate-400">
                <a href="#" className="hover:text-emerald-400 transition-colors">AI Scanner</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Recipe Engine</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Sustainability Score</a>
              </nav>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Resources</h4>
              <nav className="flex flex-col gap-3 text-sm text-slate-400">
                <a href="#" className="hover:text-emerald-400 transition-colors">Blog</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Hackathon Details</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Gemini API Docs</a>
              </nav>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Legal</h4>
              <nav className="flex flex-col gap-3 text-sm text-slate-400">
                <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
              </nav>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-sm text-slate-500">© 2026 EcoPantry AI. Built with ❤️ for Gemini Hackathon.</p>
            <div className="flex items-center gap-6">
              <a href="https://github.com/Haris301301" target="_blank" rel="noopener noreferrer"><Github className="text-slate-400 hover:text-white cursor-pointer transition-colors" size={24} /></a>
              <a href="https://devpost.com/haristugas301" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src="/devpost.svg" alt="Devpost" className="w-12 h-12 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- HALAMAN 1: HOME ---
function HomeView({ setCurrentView }) {
  return (
    <div className="relative overflow-hidden">
      <section className="relative pt-24 pb-32">
        <div className="bg-emerald-400/10 absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="bg-teal-400/10 absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="mx-auto max-w-7xl px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-sm font-bold mb-8 animate-fade-in-up">
            <Sparkles size={16} className="text-emerald-500" /><span>Powered by Google Gemini 3.0 Pro</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-[1.1]">Turn Leftovers into <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Culinary Masterpieces.</span></h1>
          <p className="mx-auto max-w-2xl text-xl text-slate-600 mb-10 leading-relaxed">Stop guessing. Snap a photo of your fridge and let our AI Chef instantly identify ingredients to create personalized, zero-waste recipes.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={() => setCurrentView('scanner')} className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold text-white transition-all bg-emerald-600 rounded-2xl hover:bg-emerald-700 hover:scale-105 shadow-xl shadow-emerald-200"><Camera size={24} /> Scan My Fridge</button>
            <button onClick={() => setCurrentView('about')} className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold text-emerald-800 transition-all bg-emerald-50 border border-emerald-100 rounded-2xl hover:bg-emerald-100">Learn More</button>
          </div>
        </div>
      </section>
      <section className="relative py-20 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="mx-auto max-w-7xl px-4 relative z-10">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-800/50">
              {[{val:"1.3B", txt:"Tons Food Wasted/Year"}, {val:"99%", txt:"AI Detection Accuracy"}, {val:"<2s", txt:"Analysis Speed"}, {val:"∞", txt:"Recipe Possibilities"}].map((stat, i) => (
                <div key={i}><div className="text-4xl font-bold text-emerald-400 mb-2">{stat.val}</div><div className="text-sm text-slate-400">{stat.txt}</div></div>
              ))}
           </div>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-16"><h2 className="text-4xl font-bold text-slate-900 mb-4">Why EcoPantry?</h2><p className="text-xl text-slate-500">More than just a recipe app.</p></div>
          <div className="grid md:grid-cols-3 gap-8">
             {[
               {icon: <Camera size={28}/>, title:"Visual Intelligence", color:"bg-emerald-100 text-emerald-600", desc:"Gemini 3.0 Vision analyzes complex fridge scenes, identifying multiple ingredients even in low light."},
               {icon: <ChefHat size={28}/>, title:"Creative Chef", color:"bg-orange-100 text-orange-600", desc:"Our AI understands flavor profiles and invents culinary solutions for your specific leftovers."},
               {icon: <TrendingDown size={28}/>, title:"Impact Tracker", color:"bg-blue-100 text-blue-600", desc:"Track how much food (and money) you save each month. Visualize your contribution to a greener planet."}
             ].map((feat, i) => (
               <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-all hover:shadow-lg group">
                  <div className={`w-14 h-14 ${feat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>{feat.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{feat.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feat.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// --- HALAMAN 2: SCANNER ---
function ScannerView({ isScanning, onScan }) {
  const fileInputRef = React.useRef(null);
  const cameraInputRef = React.useRef(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      onScan(file); 
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-10"><h2 className="text-4xl font-bold mb-4 text-slate-900">AI Fridge Scanner</h2><p className="text-lg text-slate-500">Choose how you want to capture your ingredients.</p></div>
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
        <input type="file" ref={cameraInputRef} className="hidden" accept="image/*" capture="environment" onChange={handleFileChange} />
        <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-slate-300 min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden shadow-sm hover:border-emerald-500 transition-colors group">
          {isScanning ? (
             <div className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center rounded-[2.5rem]">
                {preview && <div className="absolute inset-0 w-full h-full"><img src={preview} alt="Scanning..." className="w-full h-full object-cover opacity-30 blur-sm" /></div>}
                <div className="relative mb-8 z-30">
                  <div className="w-24 h-24 border-[6px] border-slate-100 border-t-emerald-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center"><Sparkles size={32} className="text-emerald-500 animate-pulse" fill="currentColor"/></div>
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-2 relative z-30">Analyzing...</h3>
                <p className="text-slate-500 text-lg relative z-30">Gemini Vision is identifying ingredients</p>
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent shadow-[0_0_20px_rgba(16,185,129,0.8)] animate-scan z-40"></div>
             </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-8 w-full h-full gap-8">
              <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"><Camera size={48} /></div>
              <h3 className="text-3xl font-bold text-slate-900">Upload or Snap</h3>
              <div className="flex flex-col sm:flex-row gap-6 w-full max-w-lg justify-center">
                <button onClick={() => fileInputRef.current.click()} className="flex-1 flex flex-col items-center justify-center gap-3 p-6 rounded-3xl border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50/50 transition-all group/btn">
                  <div className="bg-slate-100 p-4 rounded-full text-slate-600 group-hover/btn:bg-emerald-100 group-hover/btn:text-emerald-600 transition-colors"><Upload size={28} /></div>
                  <div className="text-center"><span className="block font-bold text-lg text-slate-900">Upload Image</span><span className="text-sm text-slate-500">From Gallery</span></div>
                </button>
                <button onClick={() => cameraInputRef.current.click()} className="flex-1 flex flex-col items-center justify-center gap-3 p-6 rounded-3xl border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50/50 transition-all group/btn">
                  <div className="bg-slate-100 p-4 rounded-full text-slate-600 group-hover/btn:bg-emerald-100 group-hover/btn:text-emerald-600 transition-colors"><Camera size={28} /></div>
                  <div className="text-center"><span className="block font-bold text-lg text-slate-900">Take Photo</span><span className="text-sm text-slate-500">Use Camera</span></div>
                </button>
              </div>
              <p className="text-slate-400 text-sm mt-4">Supports JPG, PNG, HEIC</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- HALAMAN 3: RECIPES (SOLUSI: SEARCH ENGINE THUMBNAIL) ---
function RecipesView({ recipes, ingredients, setCurrentView }) {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div><h2 className="text-3xl font-bold text-slate-900 mb-2">✨ Chef's Suggestions</h2><p className="text-slate-500 text-lg">Found {ingredients.length} ingredients from your scan.</p></div>
          <button onClick={() => setCurrentView('scanner')} className="text-emerald-600 font-bold hover:underline flex items-center gap-2 text-lg"><Search size={20}/> Scan Another Photo</button>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm mb-12">
           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2"><Camera size={16}/> Detected Ingredients</h3>
           <div className="flex flex-wrap gap-3">{ingredients.map((ing, i) => (<span key={i} className="px-5 py-2.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl text-base font-medium flex items-center gap-2"><Check size={16} className="text-emerald-500" /> {ing.name} <span className="text-emerald-400/60 ml-1">| {ing.quantity}</span></span>))}</div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {recipes.map((recipe) => (
            <div key={recipe.id} className="group bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="h-56 bg-slate-200 relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10"></div>
                 {/* TRICK: Menggunakan Bing Image Search Thumbnail
                    Ini akan mencari gambar berdasarkan judul resep dan mengambil thumbnail-nya.
                    Jauh lebih akurat daripada AI Generator gratisan.
                 */}
                 <img 
                    src={`https://tse2.mm.bing.net/th?q=${encodeURIComponent(recipe.title + " food meal")}&w=800&h=600&c=7&rs=1`} 
                    alt={recipe.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    loading="lazy" 
                    onError={(e) => { e.target.src = "https://placehold.co/800x600?text=No+Image"; }} // Fallback jika gagal
                 />
                 <div className="absolute bottom-6 left-6 z-20 text-white right-6"><h3 className="text-2xl font-bold leading-tight">{recipe.title}</h3></div>
                 <div className="absolute top-6 right-6 z-20 bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide">{recipe.difficulty}</div>
              </div>
              <div className="p-8">
                <div className="flex justify-between text-sm text-slate-500 mb-8 pb-8 border-b border-slate-100">
                  <div className="flex items-center gap-2"><Clock size={18} className="text-emerald-500"/> {recipe.cookTime}</div>
                  <div className="flex items-center gap-2"><TrendingDown size={18} className="text-emerald-500"/> {recipe.calories}</div>
                </div>
                <div className="mb-8">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Key Ingredients</p>
                  <div className="flex flex-wrap gap-2">
                    {recipe.ingredients.slice(0, 3).map((ing, idx) => (<span key={idx} className="text-xs bg-slate-100 px-3 py-1.5 rounded-lg text-slate-600 font-medium">{ing}</span>))}
                    {recipe.ingredients.length > 3 && <span className="text-xs text-slate-400 px-2 py-1.5">+{recipe.ingredients.length - 3}</span>}
                  </div>
                </div>
                <a href={`https://www.google.com/search?q=${encodeURIComponent(recipe.title + " recipe instructions")}`} target="_blank" rel="noopener noreferrer" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-emerald-200 no-underline">View Full Recipe <ArrowRight size={20} /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- HALAMAN 4: ABOUT (DEVPOST LARGE w-16) ---
function AboutView({ setCurrentView }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="pt-32 pb-20 px-4 text-center bg-white border-b border-slate-100">
        <div className="bg-emerald-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 text-emerald-600 rotate-3 hover:rotate-6 transition-transform"><Leaf size={40} fill="currentColor" /></div>
        <h1 className="text-5xl font-extrabold text-slate-900 mb-6">Innovating for a <span className="text-emerald-600">Greener Future</span></h1>
        <p className="max-w-3xl mx-auto text-xl text-slate-600 leading-relaxed">EcoPantry connects advanced Artificial Intelligence with everyday kitchen habits to tackle one of the world's biggest challenges: Food Waste.</p>
      </section>
      <section className="py-24 px-4 max-w-7xl mx-auto">
         <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
               <h3 className="text-emerald-600 font-bold uppercase tracking-wider mb-2">Our Mission</h3>
               <h2 className="text-4xl font-bold text-slate-900 mb-6">Why we built this?</h2>
               <div className="space-y-6 text-lg text-slate-600"><p>Every year, <span className="font-bold text-slate-900">1.3 billion tons</span> of food is wasted globally. That's enough to feed 3 billion people.</p><p>As students and developers, we realized that the problem isn't just about supply—it's about information. We buy food, put it in the fridge, and forget about it.</p><p>EcoPantry was born to bridge that gap. We use Gemini AI to give users "Kitchen Superpowers"—instantly recognizing what they have and telling them exactly how to use it.</p></div>
            </div>
            <div className="bg-slate-200 rounded-[3rem] h-[500px] relative overflow-hidden shadow-2xl"><div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center text-white p-10 text-center"><div><Globe size={80} className="mx-auto mb-6 opacity-80"/><h3 className="text-3xl font-bold">Saving the Planet,<br/>One Meal at a Time.</h3></div></div></div>
         </div>
      </section>
      <section className="py-24 bg-slate-900 text-white">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-16">The Technology Stack</h2>
            <div className="grid md:grid-cols-3 gap-8">
               {[{icon: <Code size={32}/>, color:"bg-blue-500/20 text-blue-400", title:"React + Vite", desc:"Lightning fast frontend interface designed for seamless mobile and desktop experience."}, {icon: <Sparkles size={32}/>, color:"bg-purple-500/20 text-purple-400", title:"Google Gemini 3.0", desc:"The brain of the operation. Multimodal vision capabilities to \"see\" food like a human chef."}, {icon: <Server size={32}/>, color:"bg-green-500/20 text-green-400", title:"Python Flask", desc:"Robust backend processing to handle image uploads and secure API communication."}].map((stack, i) => (
                 <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"><div className={`w-16 h-16 ${stack.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>{stack.icon}</div><h3 className="text-xl font-bold mb-3">{stack.title}</h3><p className="text-slate-400">{stack.desc}</p></div>
               ))}
            </div>
         </div>
      </section>
      <section className="py-24 px-4 text-center">
         <h2 className="text-3xl font-bold text-slate-900 mb-12">Meet the Creator</h2>
         <div className="inline-block bg-white p-10 rounded-[2rem] border border-slate-200 shadow-xl max-w-lg w-full">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-emerald-100 overflow-hidden shadow-lg"><img src="/profile.jpg" alt="Haris Azhari Ramadhan" className="w-full h-full object-cover"/></div>
            <h3 className="text-2xl font-bold text-slate-900">Haris Azhari Ramadhan</h3>
            <p className="text-emerald-600 font-medium mb-6">Full Stack Developer & AI Enthusiast</p>
            <p className="text-slate-500 mb-8 leading-relaxed">"I built EcoPantry because I believe technology should solve real-world problems. Participating in the Gemini Hackathon gave me the chance to turn this vision into reality."</p>
            <div className="flex justify-center gap-6 items-center">
               <a href="https://github.com/Haris301301" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-900 transition-colors"><Github size={32}/></a>
               <a href="https://devpost.com/haristugas301" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" title="View on Devpost"><img src="/devpost.svg" alt="Devpost" className="w-16 h-16"/></a>
            </div>
         </div>
      </section>
      <div className="pb-20 text-center"><button onClick={() => setCurrentView('home')} className="text-emerald-600 font-bold hover:text-emerald-700 hover:underline text-lg">Back to Home</button></div>
    </div>
  );
}