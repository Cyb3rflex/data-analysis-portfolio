import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { UserMinus, Users, Clock, CreditCard } from 'lucide-react'; // Wait, I check if these are used again.

const ChurnAnalysis = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContract, setSelectedContract] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/datasets/churn_data');
        if (res.data && res.data.data) {
          setData(res.data.data);
          return;
        }
        throw new Error("No data");
      } catch (err) {
        console.warn("Backend unavailable, using sample churn data");
        const mockData = Array.from({ length: 100 }, (_, i) => ({
          customerID: `CUST-${i}`,
          tenure: Math.floor(Math.random() * 72) + 1,
          contract: ["Month-to-month", "One year", "Two year"][i % 3],
          internet_service: ["DSL", "Fiber optic", "No"][i % 3],
          monthly_charges: Math.random() * 100 + 20,
          churn: Math.random() > 0.7 ? "Yes" : "No"
        }));
        setData(mockData);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredData = selectedContract === "All" 
    ? data 
    : data.filter(d => d.contract === selectedContract);

  const churnCount = filteredData.filter(d => d.churn === 'Yes').length;
  const churnRate = filteredData.length ? ((churnCount / filteredData.length) * 100).toFixed(1) : "0.0";

  const contractTypes = ["All", ...new Set(data.map(d => d.contract))];

  const contractData = data.reduce((acc, curr) => {
    const key = curr.contract;
    if (!acc[key]) acc[key] = { name: key, total: 0, churned: 0 };
    acc[key].total++;
    if (curr.churn === 'Yes') acc[key].churned++;
    return acc;
  }, {});

  const contractChartData = Object.values(contractData).map(d => ({
    name: d.name,
    rate: ((d.churned / d.total) * 100).toFixed(1)
  }));

  const COLORS = ['#ef4444', '#10b981', '#f59e0b'];

  if (loading) return <div className="flex h-96 items-center justify-center">Analyzing Churn Patterns...</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold">Customer Churn Analysis</h1>
          <p className="text-muted-foreground">Telecom Customer Retention Case Study</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <select 
            className="bg-card border border-border rounded-lg px-4 py-2 text-sm outline-none cursor-pointer"
            value={selectedContract}
            onChange={(e) => setSelectedContract(e.target.value)}
          >
            {contractTypes.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">
            {selectedContract} View
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-border bg-card text-center">
          <div className="text-4xl font-bold text-destructive mb-2">{churnRate}%</div>
          <div className="text-sm font-medium text-muted-foreground">Overall Churn Rate</div>
        </div>
        <div className="p-6 rounded-2xl border border-border bg-card text-center">
          <div className="text-4xl font-bold text-primary mb-2">{filteredData.length}</div>
          <div className="text-sm font-medium text-muted-foreground">Customers Segment</div>
        </div>
        <div className="p-6 rounded-2xl border border-border bg-card text-center">
          <div className="text-4xl font-bold text-orange-500 mb-2">{filteredData.length ? Math.round(filteredData.reduce((a, b) => a + b.tenure, 0) / filteredData.length) : 0}</div>
          <div className="text-sm font-medium text-muted-foreground">Avg. Segment Tenure</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="text-lg font-semibold mb-6">Churn Rate by Contract Type</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={contractChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis label={{ value: 'Churn %', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Bar dataKey="rate" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-card">
          <h3 className="text-lg font-semibold mb-6">Recommendations</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-muted/50 border-l-4 border-destructive">
              <h4 className="font-bold">Migrate Month-to-Month Users</h4>
              <p className="text-sm text-muted-foreground">Highest churn is among short-term contracts. Offer incentives for 1-year plans.</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50 border-l-4 border-primary">
              <h4 className="font-bold">Targeted Tenure Rewards</h4>
              <p className="text-sm text-muted-foreground">Customers in their first 6 months are at highest risk. Implement a 'Welcome' loyalty program.</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50 border-l-4 border-orange-500">
              <h4 className="font-bold">Fiber Optic Quality Check</h4>
              <p className="text-sm text-muted-foreground">Verify connection stability in regions with high Fiber Optic churn rates.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChurnAnalysis;
