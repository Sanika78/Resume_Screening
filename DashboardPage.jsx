import Dashboard from '../components/Dashboard';
import CandidateDrawer from '../components/CandidateDrawer';

function DashboardPage({
  candidates,
  onCardClick,
  selectedCandidate,
  drawerOpen,
  setDrawerOpen,
  analytics,
  topLimit,
  setTopLimit,
  isAnalyzing,
  onAnalyzeResumes,
  onNewSession,
  onGenerateQuestions,
  uploadedFiles,
}) {
  return (
    <>
      <Dashboard
        candidates={candidates}
        onCardClick={onCardClick}
        analytics={analytics}
        topLimit={topLimit}
        setTopLimit={setTopLimit}
        isAnalyzing={isAnalyzing}
        onAnalyzeResumes={onAnalyzeResumes}
        onNewSession={onNewSession}
        uploadedFiles={uploadedFiles}
      />
      <CandidateDrawer
        candidate={selectedCandidate}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onGenerateQuestions={onGenerateQuestions}
      />
    </>
  );
}

export default DashboardPage;
