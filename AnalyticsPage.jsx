import Analytics from '../components/Analytics';

function AnalyticsPage({ candidates, analytics }) {
  return (
    <div className="page-shell">
      <Analytics candidates={candidates} analytics={analytics} />
    </div>
  );
}

export default AnalyticsPage;
