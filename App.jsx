import { useMemo, useState } from 'react';
import { FileSearch2, FileText, LayoutGrid, BarChart3, FileSpreadsheet, Settings, Sparkles, RefreshCw, CheckCircle2, AlertCircle, FileDown } from 'lucide-react';
import DashboardPage from './pages/DashboardPage';
import UploadPage from './pages/UploadPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ReportsPage from './pages/ReportsPage';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import { analyzeJdApi, screenResumesApi, generateInterviewQuestionsApi } from './utils/atsApi';
import './styles/dashboard.css';
import './styles/sidebar.css';
import './styles/navbar.css';
import './styles/cards.css';

const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'job', label: 'Job Description', icon: FileText },
  { id: 'upload', label: 'Upload Resume', icon: FileSearch2 },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'reports', label: 'Reports', icon: FileSpreadsheet },
  { id: 'settings', label: 'Settings', icon: Settings },
];

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jdAnalysis, setJdAnalysis] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [toast, setToast] = useState(null);
  const [topLimit, setTopLimit] = useState('All');

  const filteredCandidates = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return candidates.filter(candidate =>
      [candidate.name, candidate.skills.join(' '), candidate.education].join(' ').toLowerCase().includes(term)
    );
  }, [candidates, searchTerm]);

  const sortedCandidates = useMemo(() => [...filteredCandidates].sort((a, b) => b.match - a.match), [filteredCandidates]);
  const visibleCandidates = useMemo(() => {
    if (topLimit === 'All') return sortedCandidates;
    return sortedCandidates.slice(0, Number(topLimit));
  }, [sortedCandidates, topLimit]);

  const showToast = (message, tone = 'success') => {
    setToast({ message, tone });
    window.setTimeout(() => setToast(null), 2800);
  };

  const handleCardClick = candidate => {
    setSelectedCandidate(candidate);
    setDrawerOpen(true);
  };

  const handleSaveJd = async () => {
    if (!jobDescription.trim()) {
      showToast('Paste a job description before saving.', 'error');
      return;
    }

    setIsAnalyzing(true);
    const analysis = await analyzeJdApi(jobDescription);
    setJdAnalysis(analysis);
    setIsAnalyzing(false);
    showToast('Job description analysis completed.', 'success');
  };

  const handleClearJd = () => {
    setJobDescription('');
    setJdAnalysis(null);
    showToast('Job description cleared.', 'info');
  };

  const handleAnalyzeResumes = async () => {
    if (!jobDescription.trim()) {
      showToast('Add a job description before screening.', 'error');
      return;
    }

    if (!uploadedFiles.length) {
      showToast('Upload at least one resume first.', 'error');
      return;
    }

    setIsAnalyzing(true);
    const analysis = jdAnalysis || await analyzeJdApi(jobDescription);
    setJdAnalysis(analysis);
    const result = await screenResumesApi({ files: uploadedFiles, jdText: jobDescription, jdAnalysis: analysis });
    setCandidates(result.candidates || []);
    setAnalytics(result.analytics || null);
    setIsAnalyzing(false);
    showToast('Resume analysis completed.', 'success');
  };

  const handleNewSession = () => {
    setJobDescription('');
    setJdAnalysis(null);
    setCandidates([]);
    setAnalytics(null);
    setUploadedFiles([]);
    setSelectedCandidate(null);
    setDrawerOpen(false);
    setSearchTerm('');
    setTopLimit('All');
    showToast('New screening session started.', 'info');
  };

  const handleGenerateQuestions = async candidate => {
    const questions = await generateInterviewQuestionsApi(candidate, jobDescription);
    setCandidates(prev => prev.map(item => item.id === candidate.id ? { ...item, interviewQuestions: questions.questions } : item));
    showToast('Interview questions generated.', 'success');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'upload':
        return <UploadPage uploadedFiles={uploadedFiles} setUploadedFiles={setUploadedFiles} isUploading={isUploading} setIsUploading={setIsUploading} />;
      case 'analytics':
        return <AnalyticsPage candidates={visibleCandidates} analytics={analytics} />;
      case 'reports':
        return <ReportsPage candidates={visibleCandidates} />;
      case 'job':
        return (
          <div className="page-shell">
            <div className="hero-card">
              <div className="hero-card__header">
                <div>
                  <p className="eyebrow">Job Description</p>
                  <h2>Dynamic Hiring Brief</h2>
                </div>
                <div className="action-row">
                  <button className="ghost-btn" onClick={handleClearJd}><RefreshCw size={16} /> Clear JD</button>
                  <button className="ghost-btn" onClick={handleSaveJd}><Sparkles size={16} /> Analyze JD</button>
                  <button className="primary-btn" onClick={handleSaveJd}><Sparkles size={16} /> Save JD</button>
                </div>
              </div>
              <label className="textarea-block">
                <span>Paste the Job Description here...</span>
                <textarea value={jobDescription} onChange={e => setJobDescription(e.target.value)} placeholder="Paste the Job Description here..." />
              </label>
              <div className="analysis-summary">
                {jdAnalysis ? (
                  <>
                    <div className="skill-row">
                      {jdAnalysis.skills?.map(skill => <span key={skill} className="skill-pill soft">{skill}</span>)}
                    </div>
                    <p className="muted-text">Experience: {jdAnalysis.experience || 'N/A'} • Education: {jdAnalysis.education || 'N/A'} • Certifications: {jdAnalysis.certifications?.join(', ') || 'None'}</p>
                  </>
                ) : (
                  <p className="muted-text">Save the JD to extract skills, experience, education, certifications, and keywords.</p>
                )}
              </div>
            </div>
          </div>
        );
      case 'dashboard':
      default:
        return (
          <DashboardPage
            candidates={visibleCandidates}
            onCardClick={handleCardClick}
            selectedCandidate={selectedCandidate}
            drawerOpen={drawerOpen}
            setDrawerOpen={setDrawerOpen}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            analytics={analytics}
            topLimit={topLimit}
            setTopLimit={setTopLimit}
            isAnalyzing={isAnalyzing}
            onAnalyzeResumes={handleAnalyzeResumes}
            onNewSession={handleNewSession}
            onGenerateQuestions={handleGenerateQuestions}
            uploadedFiles={uploadedFiles}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      <Sidebar navigation={navigation} activePage={activePage} setActivePage={setActivePage} />
      <div className="main-panel">
        <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        {toast && (
          <div className={`toast ${toast.tone}`}>
            {toast.tone === 'error' ? <AlertCircle size={16} /> : toast.tone === 'info' ? <FileDown size={16} /> : <CheckCircle2 size={16} />}
            <span>{toast.message}</span>
          </div>
        )}
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
