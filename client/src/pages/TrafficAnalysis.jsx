import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';
import { Globe, MousePointer2, Clock, Share2 } from 'lucide-react';

const TrafficAnalysis = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSource, setSelectedSource] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/datasets/traffic_data');
        if (res.data && res.data.data) {
          setData(res.data.data);
          return;
        }
        throw new Error("No data");
      } catch (err) {
        console.warn("Backend unavailable, using sample traffic data");
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
        const sources = ["Organic Search", "Social Media", "Referral", "Direct"];
        const mockData = [];
        months.forEach(month => {
          sources.forEach(source => {
            mockData.push({
              month,
              source,
              visitors: Math.floor(Math.random() * 2000) + 500,
              conversions: Math.floor(Math.random() * 50) + 10,
              bounce_rate: Math.random() * 0.5 + 0.2
            });
          });
        });
        setData(mockData);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredData = selectedSource === "All" 
    ? data 
    : data.filter(d => d.source === selectedSource);

  const sourcesList = ["All", ...new Set(data.map(d => d.source))];

  // Aggregate by month
  const monthlyData = filteredData.reduce((acc, curr) => {
    if (!acc[curr.month]) acc[curr.month] = { month: curr.month, visitors: 0, conversions: 0 };
    acc[curr.month].visitors += curr.visitors;
    acc[curr.month].conversions += curr.conversions;
    return acc;
  }, {});

  const monthlyChartData = Object.values(monthlyData);

  const sourceData = filteredData.reduce((acc, curr) => {
    if (!acc[curr.source]) acc[curr.source] = { name: curr.source, value: 0 };
    acc[curr.source].value += curr.visitors;
    return acc;
  }, {});

  const sourceChartData = Object.values(sourceData);

  if (loading) return <div className="flex h-96 items-center justify-center">Measuring Web Traffic...</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold">Website Traffic Analysis</h1>
          <p className="text-muted-foreground">Web Analytics & Marketing Insight Case Study</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <select 
            className="bg-card border border-border rounded-lg px-4 py-2 text-sm outline-none cursor-pointer"
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value)}
          >
            {sourcesList.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">
            {selectedSource} Segment
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <TrafficMetric icon={<Globe className="text-blue-500" />} label="Segment Visitors" value={filteredData.reduce((a, b) => a + b.visitors, 0).toLocaleString()} />
        <TrafficMetric icon={<MousePointer2 className="text-green-500" />} label="Conversions" value={filteredData.reduce((a, b) => a + b.conversions, 0).toLocaleString()} />
        <TrafficMetric icon={<Clock className="text-purple-500" />} label="Avg. Bounce Rate" value={`${filteredData.length ? (filteredData.reduce((a, b) => a + b.bounce_rate, 0) / filteredData.length * 100).toFixed(1) : 0}%`} />
        <TrafficMetric icon={<Share2 className="text-pink-500" />} label="Traffic Channels" value="4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="text-lg font-semibold mb-6">Traffic & Conversion Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="visitors" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                <Line yAxisId="right" type="monotone" dataKey="conversions" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="text-lg font-semibold mb-6">Acquisition Channels</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceChartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="value" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const TrafficMetric = ({ icon, label, value }) => (
  <div className="p-6 rounded-2xl border border-border bg-card flex items-center gap-4">
    <div className="p-3 rounded-xl bg-muted">{icon}</div>
    <div>
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  </div>
);

export default TrafficAnalysis;
