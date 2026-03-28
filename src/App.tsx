import { useState, useEffect } from 'react';
import { 
  Menu, 
  History, 
  School, 
  Rocket, 
  ArrowRight, 
  Search, 
  CheckCircle2, 
  ShieldCheck, 
  MessageSquare, 
  Play, 
  Calendar, 
  Flag, 
  PlusCircle, 
  Compass, 
  Handshake, 
  UserCircle,
  Verified,
  Network,
  Zap,
  Brain,
  Quote,
  Clock,
  IndianRupee
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Expert, Message, Milestone, MentorshipRequest } from './types';

// --- Mock Data ---

const MOCK_EXPERTS: Expert[] = [
  {
    id: '1',
    name: 'Arthur J. Sterling',
    role: 'Operations & Scale Guru',
    rate: 5000,
    experience: '35+ years of Margdarshan',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop',
    topRated: true
  },
  {
    id: '2',
    name: 'Dr. Elena Vance',
    role: 'Strategic Finance Acharya',
    rate: 7500,
    experience: '28 years in Corporate Governance',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&auto=format&fit=crop',
    formerRole: 'Former CFO at Fortune 500'
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    role: 'Legal & Niti Expert',
    rate: 4500,
    experience: '40 years in Regulations',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Sarah Jennings',
    role: 'Sanskriti & HR Leader',
    rate: 6000,
    experience: '32 years in Leadership',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&h=200&auto=format&fit=crop'
  }
];

const MOCK_MESSAGES: Message[] = [
  {
    id: '1',
    senderId: 'elena',
    senderName: 'Elena',
    senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=50&h=50&auto=format&fit=crop',
    text: "I've reviewed the market entry documents for the DACH region. The competitive analysis looks solid, but we need to refine the regulatory compliance section for Germany specifically.",
    timestamp: '10:24 AM',
    isMe: false
  },
  {
    id: '2',
    senderId: 'me',
    senderName: 'Me',
    senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=50&h=50&auto=format&fit=crop',
    text: "Makes sense. I'll pull in the legal team's latest memo on GDPR-2 standards to address that. Should I upload it here or via the shared drive?",
    timestamp: '10:28 AM',
    isMe: true
  },
  {
    id: '3',
    senderId: 'elena',
    senderName: 'Elena',
    senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=50&h=50&auto=format&fit=crop',
    text: "Upload it here, please. I'll include it in the final review for tomorrow's session. Excellent progress!",
    timestamp: '10:31 AM',
    isMe: false
  }
];

const MOCK_MILESTONES: Milestone[] = [
  {
    id: '1',
    title: 'Market Entry Review',
    description: 'Initial assessment of DACH region potential and entry barriers.',
    status: 'completed',
    amount: 50000,
    paymentStatus: 'Payment Released'
  },
  {
    id: '2',
    title: 'Regulatory Strategy',
    description: 'Compliance mapping for German financial and privacy sectors.',
    status: 'in-progress',
    amount: 75000,
    paymentStatus: 'In Escrow'
  },
  {
    id: '3',
    title: 'Strategic Partnerships',
    description: 'Identifying and vetting 3-5 key local distribution partners.',
    status: 'upcoming',
    amount: 100000,
    paymentStatus: 'Upcoming'
  },
  {
    id: '4',
    title: 'Project Wrap & Final Report',
    description: 'Complete GTM strategy handover and board deck preparation.',
    status: 'final'
  }
];

const MOCK_REQUESTS: MentorshipRequest[] = [
  {
    id: '1',
    senderName: 'Sarah Chen',
    senderAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&h=100&auto=format&fit=crop',
    company: 'EcoFlow Logistics',
    status: 'New Venture',
    message: "Seeking advice on scaling cold-chain logistics for sustainable food distribution. We've hit a bottleneck in our mid-west expansion strategy.",
    receivedAt: '2h ago'
  },
  {
    id: '2',
    senderName: 'Marcus Thorne',
    senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&h=100&auto=format&fit=crop',
    company: 'Nebula Cloud',
    status: 'Series A',
    message: 'Need a veteran perspective on navigating enterprise sales cycles and organizational hierarchy within Fortune 500 tech clients.',
    receivedAt: '5h ago'
  }
];

// --- Components ---

const Header = ({ onMenuClick }: { onMenuClick?: () => void }) => (
  <header className="bg-background/90 backdrop-blur-md shadow-sm fixed top-0 z-50 w-full border-b border-outline-variant/10">
    <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="text-primary hover:bg-surface-container p-2 rounded-full transition-colors">
          <Menu size={24} />
        </button>
        <h1 className="font-headline font-black tracking-tighter text-xl text-primary">GYANSETU</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-primary-container overflow-hidden ring-2 ring-outline-variant/15">
          <img 
            alt="User Avatar" 
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&h=100&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  </header>
);

const BottomNav = ({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) => (
  <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2 bg-background/80 backdrop-blur-xl z-50 rounded-t-2xl border-t border-outline-variant/15 shadow-lg">
    {[
      { id: 'discover', icon: Compass, label: 'Discover' },
      { id: 'engagements', icon: Handshake, label: 'Engagements' },
      { id: 'messages', icon: MessageSquare, label: 'Messages' },
      { id: 'profile', icon: UserCircle, label: 'Profile' }
    ].map((tab) => (
      <button
        key={tab.id}
        onClick={() => onTabChange(tab.id)}
        className={`flex flex-col items-center justify-center px-3 py-1 transition-all duration-200 ${
          activeTab === tab.id 
            ? 'text-secondary bg-secondary-fixed/20 rounded-xl' 
            : 'text-primary/50 hover:text-primary'
        }`}
      >
        <tab.icon size={24} fill={activeTab === tab.id ? 'currentColor' : 'none'} />
        <span className="font-body text-[11px] font-semibold tracking-wide uppercase mt-1">{tab.label}</span>
      </button>
    ))}
  </nav>
);

// --- Screens ---

const OnboardingScreen = ({ onStart }: { onStart: (role: string) => void }) => (
  <div className="flex-grow flex flex-col md:flex-row min-h-screen">
    <section className="md:w-5/12 hero-gradient p-8 md:p-16 flex flex-col justify-between text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none indian-pattern"></div>
      <div className="z-10">
        <div className="mb-12 flex items-center gap-2">
          <History className="text-secondary-fixed w-10 h-10" />
          <span className="font-headline font-black text-3xl tracking-tighter uppercase">GyanSetu</span>
        </div>
        <h1 className="font-headline font-extrabold text-5xl md:text-7xl tracking-tighter mb-8 leading-[0.9]">
          Connect your years of <span className="text-secondary-fixed">Knowledge</span> with the <span className="opacity-80">Future ones</span>
        </h1>
        <p className="text-xl md:text-2xl text-orange-100/80 font-light leading-relaxed max-w-md">
          Bridging the gap between seasoned Gurus and the next generation of Shishyas.
        </p>
      </div>
      <div className="z-10 mt-12 md:mt-0">
        <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl wisdom-card-accent border border-white/10">
          <p className="font-headline text-sm uppercase tracking-widest text-secondary-fixed mb-2">Margdarshan Quote</p>
          <p className="italic text-lg text-orange-50 leading-snug font-headline">
            "The best way to predict the future is to learn from those who have already built parts of it."
          </p>
        </div>
      </div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 opacity-20 bg-secondary-fixed rounded-full blur-3xl"></div>
    </section>

    <section className="md:w-7/12 p-8 md:p-20 flex flex-col justify-center bg-surface">
      <div className="max-w-2xl mx-auto w-full">
        <header className="mb-12">
          <h2 className="font-headline font-bold text-4xl text-primary mb-3">Namaste, Welcome to the Archive</h2>
          <p className="text-on-surface-variant text-lg">Choose your path to begin sharing or receiving high-value insights.</p>
        </header>
        <div className="space-y-6">
          <button 
            onClick={() => onStart('expert')}
            className="group w-full text-left bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-8 border-b-4 border-transparent hover:border-secondary"
          >
            <div className="w-20 h-20 shrink-0 bg-surface-container-low rounded-2xl flex items-center justify-center group-hover:bg-secondary-fixed/30 transition-colors">
              <School className="w-10 h-10 text-primary group-hover:text-secondary transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="flex-grow">
              <h3 className="font-headline font-bold text-3xl text-primary mb-2">I am a Guru (Expert)</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Share your decades of hard-won knowledge, mentor rising founders, and maintain a lasting professional legacy.
              </p>
              <div className="mt-4 flex gap-4">
                <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-secondary">
                  <Verified size={14} /> Guru Dakshina
                </span>
                <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-secondary">
                  <Network size={14} /> Sangha Access
                </span>
              </div>
            </div>
            <div className="self-center">
              <ArrowRight className="text-outline group-hover:text-primary transition-colors" />
            </div>
          </button>

          <button 
            onClick={() => onStart('founder')}
            className="group w-full text-left bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-8 border-b-4 border-transparent hover:border-primary"
          >
            <div className="w-20 h-20 shrink-0 bg-surface-container-low rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <Rocket className="w-10 h-10 text-primary group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex-grow">
              <h3 className="font-headline font-bold text-3xl text-primary mb-2">I am a Shishya (Founder)</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Avoid expensive mistakes by consulting with veterans who have seen it all. Accelerate your growth with curated wisdom.
              </p>
              <div className="mt-4 flex gap-4">
                <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-primary">
                  <Zap size={14} /> Faster Scaling
                </span>
                <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-primary">
                  <Brain size={14} /> Direct Insights
                </span>
              </div>
            </div>
            <div className="self-center">
              <ArrowRight className="text-outline group-hover:text-primary transition-colors" />
            </div>
          </button>
        </div>
        <footer className="mt-16 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-on-surface-variant text-sm">
            Already have an account? <a className="text-primary font-bold hover:underline" href="#">Log in here</a>
          </p>
          <div className="flex gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <img 
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-surface" 
                  src={`https://picsum.photos/seed/india${i}/100/100`} 
                  alt="Avatar"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <p className="text-xs text-on-surface-variant font-medium self-center">Join 2,000+ Gurus today</p>
          </div>
        </footer>
      </div>
    </section>
  </div>
);

const DiscoveryScreen = () => (
  <main className="pt-24 px-6 max-w-7xl mx-auto pb-32">
    <section className="mb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="text-secondary font-bold tracking-widest text-xs uppercase mb-3 block">Curated Margdarshan</span>
          <h2 className="font-headline text-5xl md:text-7xl font-black text-primary leading-none tracking-tight">Find the Guru for Your Next Phase.</h2>
        </div>
        <div className="flex flex-col items-start md:items-end gap-2">
          <p className="text-on-surface-variant font-medium text-right max-w-xs">Access decades of specialized operational wisdom from retired industry titans.</p>
        </div>
      </div>
    </section>

    <section className="mb-10 sticky top-20 z-40 bg-background/95 backdrop-blur-sm py-4">
      <div className="flex flex-col lg:flex-row gap-4 items-center">
        <div className="relative w-full lg:flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors" size={20} />
          <input 
            className="w-full bg-surface-container-highest border-none border-b-2 border-outline-variant/30 focus:border-primary focus:ring-0 pl-12 pr-4 py-4 rounded-t-lg transition-all text-on-surface placeholder:text-outline/60" 
            placeholder="Search for a Guru, industry, or specific challenge..." 
            type="text" 
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 w-full lg:w-auto no-scrollbar">
          <button className="bg-primary text-on-primary px-6 py-3 rounded-full font-semibold text-sm whitespace-nowrap">All Gurus</button>
          {['Operations', 'Finance', 'Legal', 'Supply Chain'].map(cat => (
            <button key={cat} className="bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high px-6 py-3 rounded-full font-semibold text-sm transition-colors whitespace-nowrap">{cat}</button>
          ))}
        </div>
      </div>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {MOCK_EXPERTS.map((expert, idx) => (
        <motion.div 
          key={expert.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm group hover:-translate-y-1 transition-transform duration-300"
        >
          <div className="relative h-64 w-full overflow-hidden">
            <img 
              alt={expert.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              src={expert.imageUrl}
              referrerPolicy="no-referrer"
            />
            {expert.topRated && (
              <div className="absolute top-4 right-4 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                TOP RATED
              </div>
            )}
            {expert.formerRole && (
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-primary/80 to-transparent">
                <p className="text-white text-xs font-semibold tracking-widest uppercase">{expert.formerRole}</p>
              </div>
            )}
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-headline text-3xl font-bold text-primary">{expert.name}</h3>
              <span className="text-secondary font-bold">₹{expert.rate}/hr</span>
            </div>
            <p className="text-secondary font-bold text-sm mb-4">{expert.role}</p>
            <div className="flex items-center gap-2 mb-6">
              <Verified className="text-secondary" size={16} fill="currentColor" />
              <p className="text-on-surface-variant text-sm font-medium">{expert.experience}</p>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 bg-surface-container-low text-primary font-bold py-3 rounded-lg hover:bg-surface-container-high transition-colors">View Profile</button>
              <button className="flex-1 bg-secondary text-on-secondary font-bold py-3 rounded-lg hover:bg-opacity-90 transition-colors">Book Intro</button>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Wisdom Card */}
      <div className="bg-secondary-container rounded-2xl p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-on-secondary-container/5 rounded-full blur-3xl"></div>
        <div>
          <Quote className="text-on-secondary-container w-10 h-10 mb-6 opacity-20" />
          <p className="font-headline italic text-2xl text-on-secondary-container leading-relaxed mb-8">
            "The most expensive mistake a founder makes is not buying back their time when they finally have the capital to do so."
          </p>
        </div>
        <div className="border-l-4 border-secondary pl-4">
          <p className="font-bold text-primary">Guru Insight</p>
          <p className="text-on-secondary-container/70 text-sm">Saved from Arthur J. Sterling</p>
        </div>
      </div>

      {/* Concierge Card */}
      <div className="lg:col-span-1 bg-primary p-8 rounded-2xl flex flex-col justify-center text-center items-center shadow-xl">
        <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6">
          <Handshake className="text-white w-8 h-8" />
        </div>
        <h4 className="font-headline text-white text-3xl font-bold mb-4">Guru Concierge</h4>
        <p className="text-white/70 text-sm leading-relaxed mb-8">Need a specialized team of advisors? Our concierge service hand-picks experts for high-stakes M&A or pivots.</p>
        <button className="w-full py-4 border-2 border-white/30 text-white rounded-lg font-bold hover:bg-white/10 transition-all">Learn More</button>
      </div>
    </div>
  </main>
);

const CollaborationHubScreen = () => (
  <main className="max-w-7xl mx-auto px-6 py-8 pb-32 pt-24">
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
      <div className="lg:col-span-8 bg-primary text-on-primary rounded-xl p-8 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container opacity-20 -mr-20 -mt-20 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-secondary-fixed font-semibold tracking-widest text-xs uppercase">Active Collaboration</span>
            <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse"></span>
          </div>
          <h2 className="font-headline text-4xl font-black tracking-tight mb-2">Global Scale: Series B Readiness</h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl">Deep-dive advisory on international market expansion and organizational restructuring.</p>
          <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm p-4 rounded-lg w-fit">
            <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-secondary-fixed/30">
              <img 
                alt="Expert" 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&h=100&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <p className="text-xs text-white/60 font-medium uppercase tracking-tighter">Expert Advisor</p>
              <p className="font-headline font-bold text-lg">Dr. Elena Sterling</p>
            </div>
            <div className="ml-8 pl-8 border-l border-white/10">
              <p className="text-xs text-white/60 font-medium uppercase tracking-tighter">Next Session</p>
              <p className="font-headline font-bold text-lg">Tomorrow, 10:00 AM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="bg-surface-container-low p-6 rounded-xl flex-1 flex flex-col justify-between">
          <h3 className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">Project Progress</h3>
          <div className="flex items-end justify-between mb-2">
            <span className="text-4xl font-headline font-black text-primary">65%</span>
            <span className="text-xs text-outline font-bold">4 of 6 Milestones</span>
          </div>
          <div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-secondary w-[65%] rounded-full"></div>
          </div>
        </div>
        <div className="bg-secondary-fixed/10 p-6 rounded-xl flex-1 border border-secondary-fixed/20">
          <h3 className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">Escrow Balance</h3>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-3xl font-headline font-bold text-primary">₹2,50,000</span>
              <p className="text-[10px] text-secondary font-bold uppercase mt-1">Secured by WisdomTrust</p>
            </div>
            <ShieldCheck className="text-secondary w-10 h-10" />
          </div>
        </div>
      </div>
    </section>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-7 space-y-8">
        <div className="bg-surface-container-low rounded-xl flex flex-col h-[600px] shadow-sm">
          <div className="p-4 bg-white rounded-t-xl border-b border-outline-variant/15 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <MessageSquare className="text-primary w-5 h-5" />
              <h3 className="font-bold text-primary">Project Discussion</h3>
            </div>
            <span className="text-xs text-outline italic">Elena is typing...</span>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
            {MOCK_MESSAGES.map(msg => (
              <div key={msg.id} className={`flex gap-4 max-w-[85%] ${msg.isMe ? 'ml-auto flex-row-reverse' : ''}`}>
                <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 mt-1">
                  <img src={msg.senderAvatar} alt={msg.senderName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className={msg.isMe ? 'text-right' : ''}>
                  <div className={`p-4 rounded-xl shadow-sm text-sm leading-relaxed ${msg.isMe ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-primary rounded-tl-none'}`}>
                    <p>{msg.text}</p>
                  </div>
                  <span className="text-[10px] text-outline mt-1 block">{msg.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-white rounded-b-xl border-t border-outline-variant/15">
            <div className="bg-surface-container-low rounded-lg p-2 flex items-center gap-3">
              <button className="p-2 hover:bg-surface-container-highest rounded-lg transition-colors">
                <PlusCircle className="text-outline w-5 h-5" />
              </button>
              <input className="bg-transparent border-none focus:ring-0 text-sm flex-1 placeholder:text-outline" placeholder="Type your message..." type="text" />
              <button className="bg-primary text-white p-2 rounded-lg hover:opacity-90 transition-all">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm border border-outline-variant/10">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-headline font-bold text-2xl tracking-tight text-primary">Project Roadmap</h3>
            <Menu className="text-secondary w-6 h-6" />
          </div>
          <div className="space-y-0">
            {MOCK_MILESTONES.map((m, idx) => (
              <div key={m.id} className="relative pl-10 pb-10 last:pb-0">
                {idx !== MOCK_MILESTONES.length - 1 && (
                  <div className={`absolute left-[15px] top-8 bottom-0 w-0.5 ${m.status === 'completed' ? 'bg-secondary/30' : 'bg-outline-variant/30'}`}></div>
                )}
                <div className={`absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                  m.status === 'completed' ? 'bg-secondary' : 
                  m.status === 'in-progress' ? 'bg-primary border-4 border-surface ring-2 ring-primary/20' : 
                  'bg-surface-container-highest border-4 border-surface'
                }`}>
                  {m.status === 'completed' ? <CheckCircle2 className="text-white w-4 h-4" /> : 
                   m.status === 'in-progress' ? <Play className="text-white w-4 h-4" fill="currentColor" /> : 
                   m.status === 'upcoming' ? <Calendar className="text-outline w-4 h-4" /> : 
                   <Flag className="text-outline w-4 h-4" />}
                </div>
                <div className={m.status === 'upcoming' || m.status === 'final' ? 'opacity-60' : ''}>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-primary">{m.title}</h4>
                    {m.status === 'completed' && <span className="text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">Completed</span>}
                    {m.status === 'in-progress' && <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">In Progress</span>}
                  </div>
                  <p className="text-xs text-on-surface-variant mb-3">{m.description}</p>
                  {m.amount && (
                    <div className={`p-3 rounded-lg flex items-center justify-between ${m.status === 'in-progress' ? 'bg-secondary-fixed/20 border border-secondary-fixed/30' : 'bg-surface-container-low'}`}>
                      <div className="flex items-center gap-2">
                        {m.status === 'completed' ? <IndianRupee className="text-secondary w-4 h-4" /> : <ShieldCheck className="text-secondary w-4 h-4" />}
                        <span className="text-[10px] font-bold text-primary">{m.paymentStatus}</span>
                      </div>
                      <span className="text-[10px] font-bold text-outline">₹{m.amount.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 bg-secondary text-white font-bold rounded-xl shadow-lg hover:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <PlusCircle size={20} />
            Propose New Milestone
          </button>
        </div>
      </div>
    </div>
  </main>
);

const ExpertDashboardScreen = () => (
  <main className="max-w-7xl mx-auto pt-24 px-6 mb-32">
    <section className="mb-12">
      <h2 className="font-headline text-primary text-4xl md:text-6xl font-black tracking-tight mb-2">Namaste, Arthur.</h2>
      <p className="font-body text-on-surface-variant text-lg max-w-2xl">Your Margdarshan is currently guiding three high-impact ventures this month.</p>
    </section>

    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
      {[
        { icon: Handshake, label: 'Active Margdarshan', value: '08', status: 'Current', color: 'text-secondary' },
        { icon: Clock, label: 'Hours Contributed', value: '12.5', status: 'This Week', color: 'text-secondary-fixed', bg: 'bg-primary', textColor: 'text-white' },
        { icon: IndianRupee, label: 'Guru Dakshina', value: '₹1,25,000', status: 'Total', color: 'text-tertiary' }
      ].map((stat, idx) => (
        <div 
          key={idx} 
          className={`p-8 rounded-2xl shadow-sm flex flex-col justify-between h-48 group hover:scale-[1.02] transition-transform ${stat.bg || 'bg-surface-container-lowest'}`}
        >
          <div className="flex justify-between items-start">
            <stat.icon className={`${stat.color} w-8 h-8`} />
            <span className={`text-xs font-bold uppercase tracking-widest ${stat.textColor ? 'opacity-60' : 'text-outline'}`}>{stat.status}</span>
          </div>
          <div className={stat.textColor || 'text-primary'}>
            <div className="text-4xl font-black font-headline mb-1">{stat.value}</div>
            <div className={`text-sm font-bold uppercase tracking-wider ${stat.textColor ? 'opacity-70' : 'text-on-surface-variant'}`}>{stat.label}</div>
          </div>
        </div>
      ))}
    </section>

    <section className="mb-12">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h3 className="font-headline text-primary text-4xl font-bold tracking-tight">Incoming Requests</h3>
          <div className="h-1 w-12 bg-secondary mt-2"></div>
        </div>
        <button className="text-primary font-bold text-sm hover:underline">View All Requests</button>
      </div>
      <div className="space-y-6">
        {MOCK_REQUESTS.map(req => (
          <div key={req.id} className="bg-surface-container-low p-6 md:p-8 rounded-2xl flex flex-col md:flex-row md:items-center gap-8 group">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg">
                <img src={req.senderAvatar} alt={req.senderName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded uppercase tracking-tighter">{req.status}</span>
                <span className="text-xs font-bold text-outline">Received {req.receivedAt}</span>
              </div>
              <h4 className="text-2xl font-bold text-primary mb-1 font-headline">{req.senderName} • <span className="text-on-surface-variant font-medium">{req.company}</span></h4>
              <p className="text-on-surface-variant leading-relaxed max-w-2xl">{req.message}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="px-6 py-3 bg-white text-primary border border-outline-variant font-bold rounded-lg hover:bg-surface-container-high transition-colors text-sm">Review Profile</button>
              <button className="px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary-container transition-colors text-sm">Accept</button>
            </div>
          </div>
        ))}

        <div className="bg-secondary-container/20 border-l-4 border-secondary p-8 rounded-2xl mt-12">
          <div className="flex gap-4 items-start">
            <Quote className="text-secondary w-10 h-10 opacity-30" />
            <div>
              <p className="font-headline italic text-2xl text-primary leading-relaxed mb-4">"The best way to predict the future is to create it, but the wisest way to navigate it is to learn from those who have already paved the road."</p>
              <div className="flex items-center gap-2">
                <div className="w-6 h-0.5 bg-secondary"></div>
                <span className="text-sm font-bold text-secondary uppercase tracking-widest">Shared with your Shishyas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default function App() {
  const [screen, setScreen] = useState('onboarding');
  const [role, setRole] = useState<string | null>(null);

  const handleStart = (selectedRole: string) => {
    setRole(selectedRole);
    setScreen(selectedRole === 'expert' ? 'expert-dashboard' : 'discover');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AnimatePresence mode="wait">
        {screen === 'onboarding' ? (
          <motion.div 
            key="onboarding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-grow flex flex-col"
          >
            <OnboardingScreen onStart={handleStart} />
          </motion.div>
        ) : (
          <motion.div 
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-grow flex flex-col"
          >
            <Header />
            {screen === 'discover' && <DiscoveryScreen />}
            {screen === 'engagements' && <CollaborationHubScreen />}
            {screen === 'expert-dashboard' && <ExpertDashboardScreen />}
            <BottomNav activeTab={screen} onTabChange={setScreen} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
