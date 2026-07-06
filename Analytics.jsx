import { BarChart, Bar, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function Analytics({ candidates, analytics }) {
  const skillFrequency = candidates.reduce((acc, candidate) => {
    candidate.skills?.forEach(skill => {
      acc[skill] = (acc[skill] || 0) + 1;
    });
    return acc;
  }, {});

  const skillData = Object.entries(skillFrequency).map(([name, value]) => ({ name, value }));
  const educationData = candidates.reduce((acc, candidate) => {
    acc[candidate.education] = (acc[candidate.education] || 0) + 1;
    return acc;
  }, {});
  const educationChartData = Object.entries(educationData).map(([name, value]) => ({ name, value }));
  const experienceData = candidates.reduce((acc, candidate) => {
    acc[candidate.experience] = (acc[candidate.experience] || 0) + 1;
    return acc;
  }, {});
  const experienceChartData = Object.entries(experienceData).map(([name, value]) => ({ name, value }));
  const matchTrend = candidates.slice(0, 8).map(candidate => ({ name: candidate.name.split(' ')[1] || candidate.name, match: candidate.match }));
  const distributionData = analytics?.matchDistribution || [
    { label: 'High', value: candidates.filter(item => item.match >= 85).length },
    { label: 'Medium', value: candidates.filter(item => item.match >= 75 && item.match < 85).length },
    { label: 'Low', value: candidates.filter(item => item.match < 75).length },
  ];

  const radarData = [
    { subject: 'Skills', score: analytics?.topSkills?.length ? analytics.topSkills.length * 12 : 70 },
    { subject: 'Match', score: analytics?.topMatch || 70 },
    { subject: 'Confidence', score: analytics?.averageMatch || 72 },
    { subject: 'Readiness', score: analytics?.interviewReadyCandidates ? analytics.interviewReadyCandidates * 10 : 70 },
    { subject: 'Coverage', score: analytics?.topSkills?.length ? 75 : 65 },
  ];

  return (
    <aside className="analytics-panel">
      <div className="section-header">
        <h3 className="section-title">Analytics</h3>
        <span className="section-chip">Live insight</span>
      </div>
      <div className="analytics-grid">
        <div className="analytics-card">
          <h4>Match Distribution</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={distributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="label" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="value" fill="#38bdf8" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="analytics-card">
          <h4>Top Skills</h4>
          <div className="skill-row">
            {(analytics?.topSkills || []).map(skill => <span key={skill} className="skill-pill soft">{skill}</span>)}
          </div>
          {(!analytics?.topSkills?.length) && <p className="muted-text">No skills yet.</p>}
        </div>
        <div className="analytics-card">
          <h4>Skill Frequency</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={skillData.slice(0, 6)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="value" fill="#7c3aed" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="analytics-card">
          <h4>Education Mix</h4>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={educationChartData} dataKey="value" nameKey="name" outerRadius={70}>
                {educationChartData.map((entry, index) => <Cell key={entry.name} fill={['#7c3aed', '#38bdf8', '#10b981', '#f59e0b', '#ef4444'][index % 5]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="analytics-card">
          <h4>Missing Skills</h4>
          <div className="skill-row">
            {(analytics?.missingSkills || []).map(skill => <span key={skill} className="skill-pill accent">{skill}</span>)}
          </div>
          {(!analytics?.missingSkills?.length) && <p className="muted-text">No missing skills identified yet.</p>}
        </div>
        <div className="analytics-card">
          <h4>Experience Distribution</h4>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={experienceChartData} dataKey="value" nameKey="name" outerRadius={70}>
                {experienceChartData.map((entry, index) => <Cell key={entry.name} fill={['#10b981', '#f59e0b', '#7c3aed', '#ef4444'][index % 4]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="analytics-card">
          <h4>Skill Radar</h4>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.12)" />
              <PolarAngleAxis dataKey="subject" stroke="#cbd5e1" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#64748b" />
              <Radar name="Profile" dataKey="score" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.35} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="analytics-card">
          <h4>Processing Status</h4>
          <p className="muted-text">{analytics?.processingStatus || 'Awaiting screening run.'}</p>
          <p className="muted-text">Total uploaded resumes: {analytics?.totalUploadedResumes ?? candidates.length}</p>
        </div>
        <div className="analytics-card">
          <h4>Match Trend</h4>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={matchTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line type="monotone" dataKey="match" stroke="#10b981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </aside>
  );
}

export default Analytics;
