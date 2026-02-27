import React from 'react';
import { Sparkles, Download, Loader2 } from 'lucide-react';

function StaffingControls({
  onGenerate,
  onDownloadReport,
  loadingGenerate,
  hasStaffingPlan
}) {
  return (
    <div className="staffing-controls">
      <button
        type="button"
        className="btn btn-primary"
        onClick={onGenerate}
        disabled={loadingGenerate}
      >
        {loadingGenerate ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Generating...
          </>
        ) : (
          <>
            <Sparkles size={16} /> Generate Staffing Plan
          </>
        )}
      </button>
      
      <button
        type="button"
        className="btn btn-secondary"
        onClick={onDownloadReport}
        disabled={!hasStaffingPlan}
        title={
          hasStaffingPlan
            ? 'Download PDF staffing recommendation report'
            : 'Generate a staffing plan first'
        }
      >
        <Download size={16} /> Download PDF Report
      </button>
    </div>
  );
}

export default StaffingControls;