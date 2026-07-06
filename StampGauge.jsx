import { CircleCheckBig } from 'lucide-react';

function StampGauge({ value }) {
  return (
    <div className="stamp-gauge">
      <div className="stamp-gauge__ring">
        <span>{value}%</span>
      </div>
      <div className="stamp-gauge__body">
        <CircleCheckBig size={18} />
        <span>Interview readiness</span>
      </div>
    </div>
  );
}

export default StampGauge;
