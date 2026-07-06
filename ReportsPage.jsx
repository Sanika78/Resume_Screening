import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';

function ReportsPage({ candidates }) {
  const [limit, setLimit] = useState(10);
  const [sortDirection, setSortDirection] = useState('desc');
  const [search, setSearch] = useState('');

  const visibleCandidates = useMemo(() => {
    const filtered = candidates.filter(candidate =>
      `${candidate.name} ${candidate.skills.join(' ')} ${candidate.education}`.toLowerCase().includes(search.toLowerCase())
    );
    const sorted = [...filtered].sort((a, b) => (sortDirection === 'desc' ? b.match - a.match : a.match - b.match));
    return sorted.slice(0, limit);
  }, [candidates, limit, search, sortDirection]);

  return (
    <div className="page-shell">
      <div className="hero-card">
        <div className="hero-card__header">
          <div>
            <p className="eyebrow">Reports</p>
            <h2>Candidate ranking table</h2>
          </div>
          <div className="filter-row">
            <button className="ghost-btn" onClick={() => {
              const csv = ['Name,Match,Experience,Skills'].concat(candidates.map(candidate => `${candidate.name},${candidate.match},${candidate.experience},${candidate.skills.join(' | ')}`)).join('\n');
              const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
              const link = document.createElement('a');
              link.href = URL.createObjectURL(blob);
              link.download = 'candidates.csv';
              link.click();
            }}><Download size={16} /> CSV</button>
            <button className="ghost-btn" onClick={() => window.print()}><Download size={16} /> PDF</button>
            <button className="ghost-btn" onClick={() => {
              const rows = ['Name,Match,Experience,Skills'];
              candidates.forEach(candidate => rows.push(`${candidate.name},${candidate.match},${candidate.experience},${candidate.skills.join(' | ')}`));
              const blob = new Blob([rows.join('\n')], { type: 'application/vnd.ms-excel' });
              const link = document.createElement('a');
              link.href = URL.createObjectURL(blob);
              link.download = 'candidates.xls';
              link.click();
            }}><Download size={16} /> Excel</button>
            <select value={limit} onChange={e => setLimit(Number(e.target.value))}>
              <option value={5}>Top 5</option>
              <option value={10}>Top 10</option>
              <option value={20}>Top 20</option>
              <option value={50}>Top 50</option>
            </select>
            <select value={sortDirection} onChange={e => setSortDirection(e.target.value)}>
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search" />
          </div>
        </div>
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Match</th>
                <th>Experience</th>
                <th>Skills</th>
              </tr>
            </thead>
            <tbody>
              {visibleCandidates.map(candidate => (
                <tr key={candidate.id}>
                  <td>{candidate.name}</td>
                  <td>{candidate.match}%</td>
                  <td>{candidate.experience}</td>
                  <td>{candidate.skills.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReportsPage;
