import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Database, TrendingUp, Users, Globe, Code, 
  ArrowRight, BarChart3, LineChart, PieChart as PieChartIcon, 
  ShieldCheck, Zap, Layers 
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const caseStudies = [
    {
      title: "Sales Performance",
      desc: "Interactive retail analytics uncovering revenue trends and regional growth drivers.",
      icon: <BarChart3 className="h-6 w-6" />,
      path: "/sales",
      stats: "24% Growth Found",
      color: "from-blue-500/20 to-cyan-500/20",
      border: "border-blue-500/30"
    },
    {
      title: "Customer Churn",
      desc: "Predictive behavioral analysis for a telecom provider to reduce subscriber loss.",
      icon: <PieChartIcon className="h-6 w-6" />,
      path: "/churn",
      stats: "85% Accuracy",
      color: "from-purple-500/20 to-pink-500/20",
      border: "border-purple-500/30"
    },
    {
      title: "Traffic Insights",
      desc: "Marketing attribution and engagement study across multiple acquisition channels.",
      icon: <LineChart className="h-6 w-6" />,
      path: "/traffic",
      stats: "12k Data Points",
      color: "from-emerald-500/20 to-teal-500/20",
      border: "border-emerald-500/30"
    }
  ];

  const features = [
    { title: "Clean Architecture", icon: <Layers className="h-5 w-5" />, text: "Scalable MERN stack foundation." },
    { title: "Real-time Metrics", icon: <Zap className="h-5 w-5" />, text: "Dynamic charts powered by Recharts." },
    { title: "Business Strategy", icon: <ShieldCheck className="h-5 w-5" />, text: "Actionable insights for leadership." }
  ];

  return (
    <div className="space-y-32 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            2024 Portfolio Collection
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">
            DATA <span className="bg-linear-to-r from-primary via-blue-400 to-emerald-400 bg-clip-text text-transparent">INSIGHT</span><br/>
            ARCHITECT
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
            Bridging the gap between raw data and business impact. I design and implement 
            end-to-end analytics solutions that drive strategic growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              onClick={() => navigate('/sales')}
              className="px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group"
            >
              Explore Case Studies
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => document.getElementById('tech-stack')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-2xl bg-muted/50 border border-border/50 font-bold hover:bg-muted transition-all"
            >
              Technical Stack
            </button>
          </div>
        </motion.div>
      </section>

      {/* Featured Projects Showcase - The "Fancy" Part */}
      <section className="space-y-12 relative px-4">
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-4xl font-black tracking-tight">FEATURED CASE STUDIES</h2>
          <div className="h-1.5 w-24 bg-primary rounded-full"></div>
          <p className="text-muted-foreground max-w-xl font-medium">
            Deep-dive into real-world business scenarios, analyzed with Python and visualized for clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`group glass rounded-3xl p-1 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10`}
            >
              <div className={`p-8 rounded-[1.4rem] bg-linear-to-br ${study.color} h-full flex flex-col justify-between border border-transparent group-hover:${study.border}`}>
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-4 rounded-2xl bg-background/80 shadow-sm">
                      {study.icon}
                    </div>
                    <div className="px-3 py-1 rounded-lg bg-background/80 text-[10px] font-black uppercase tracking-widest">
                      {study.stats}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{study.title}</h3>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed mb-8">
                    {study.desc}
                  </p>
                </div>
                
                <button 
                  onClick={() => navigate(study.path)}
                  className="w-full py-4 rounded-xl bg-background border border-border/50 font-bold text-sm tracking-tight flex items-center justify-center gap-2 group/btn hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 shadow-sm"
                >
                  View Case Study
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust/Skills Row */}
      <section className="glass rounded-[3rem] p-12 mx-4 border border-border/20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4">
              <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                {feature.icon}
              </div>
              <h4 className="font-bold text-lg">{feature.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Subtle Section */}
      <section id="tech-stack" className="text-center space-y-8 scroll-mt-20">
        <span className="text-xs font-black tracking-widest text-muted-foreground uppercase">Powering the Analysis</span>
        <div className="flex flex-wrap justify-center gap-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
           {["Python", "React", "MongoDB", "Express", "Node.js", "Recharts"].map((tool) => (
             <span key={tool} className="text-xl font-black italic tracking-tighter">{tool}</span>
           ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

