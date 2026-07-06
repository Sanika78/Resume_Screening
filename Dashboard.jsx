import { useMemo } from 'react';
import { BrainCircuit, Users, TrendingUp, CircleCheckBig, XCircle, RefreshCw, ScanSearch } from 'lucide-react';
import CandidateCard from './CandidateCard';
import Analytics from './Analytics';

function Dashboard({ candidates, onCardClick, analytics, topLimit, setTopLimit, isAnalyzing, onAnalyzeResumes, onNewSession, uploadedFiles }) {
  const stats = useMemo(() => [
    { label: 'Total Resumes', value: analytics?.totalUploadedResumes ?? candidates.length, icon: Users },
    { label: 'Top Match', value: `${analytics?.topMatch ?? Math.max(0, ...candidates.map(item => item.match))}%`, icon: TrendingUp },
    { label: 'Average Match', value: `${analytics?.averageMatch ?? Math.round(candidates.reduce((acc, item) => acc + item.match, 0) / (candidates.length || 1))}%`, icon: BrainCircuit },
    { label: 'Interview Ready', value: analytics?.interviewReadyCandidates ?? candidates.filter(item => item.interviewReady).length, icon: CircleCheckBig },
    { label: 'Rejected', value: analytics?.rejectedCandidates ?? candidates.filter(item => !item.interviewReady).length, icon: XCircle },
  ], [analytics, candidates]);

  return (
    <div className="page-shell">
      <section className="hero-card">
        <div className="hero-card__header">
          <div>
            <p className="eyebrow">AI Resume Screening Dashboard</p>
            <h2>Dynamic ATS Workspace</h2>
            <p className="muted-text">Paste a new JD, upload resumes, and run a fresh screening cycle at any time.</p>
          </div>
          <div className="action-row">
            <button className="ghost-btn" onClick={onNewSession}><RefreshCw size={16} /> New Session</button>
            <button className="primary-btn" onClick={onAnalyzeResumes}>{isAnalyzing ? 'Analyzing...' : <><ScanSearch size={16} /> Analyze Resumes</>}</button>
          </div>
        </div>
        <div className="stats-grid">
          {stats.map(stat => {
            const Icon = stat.icon;
            return (
              <div className="stat-card" key={stat.label}>
                <Icon size={22} />
                <div>
                  <p>{stat.label}</p>
                  <strong>{stat.value}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="content-grid">
        <div>
          <div className="section-header">
            <h3 className="section-title">Candidate Ranking</h3>
            <div className="action-row">
              <span className="section-chip">{uploadedFiles.length} files uploaded</span>
              <select value={topLimit} onChange={e => setTopLimit(e.target.value)}>
                <option value="All">All</option>
                <option value="5">Top 5</option>
                <option value="10">Top 10</option>
                <option value="20">Top 20</option>
                <option value="50">Top 50</option>
              </select>
            </div>
          </div>
          <div className="card-list">
            {!candidates.length ? (
              <div className="empty-state">No candidates analyzed yet. Upload resumes and run the screening workflow.</div>
            ) : candidates.slice(0, topLimit === 'All' ? candidates.length : Number(topLimit)).map(candidate => (
              <CandidateCard key={candidate.id} candidate={candidate} onClick={() => onCardClick(candidate)} />
            ))}
          </div>
        </div>
        <Analytics candidates={candidates} analytics={analytics} />
      </section>
    </div>
  );
}

export default Dashboard;
