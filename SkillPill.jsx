function SkillPill({ label, tone = 'default' }) {
  return <span className={`skill-pill ${tone}`}>{label}</span>;
}

export default SkillPill;
