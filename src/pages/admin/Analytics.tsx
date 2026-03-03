import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { referralTrendsByDistrict, stageData } from "@/data/mockAdminData";

const COLORS = ["hsl(152, 55%, 42%)", "hsl(0, 72%, 51%)"];

const Analytics = () => (
  <div className="space-y-6">
    <h1 className="font-display text-2xl font-bold">Analytics</h1>

    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="shadow-card">
        <CardHeader><CardTitle className="text-lg">Referral Trends by District</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={referralTrendsByDistrict}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="district" tick={{ fontSize: 11 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="jan" fill="hsl(199, 89%, 38%)" name="Jan" />
              <Bar dataKey="feb" fill="hsl(199, 89%, 55%)" name="Feb" />
              <Bar dataKey="mar" fill="hsl(152, 55%, 42%)" name="Mar" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader><CardTitle className="text-lg">Early vs Late Stage Referrals</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={stageData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}%`}>
                {stageData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  </div>
);

export default Analytics;
