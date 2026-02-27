import React from 'react';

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
        {loadingGenerate ? 'Generating plan…' : 'Generate Staffing Plan'}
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
        Download PDF Report
      </button>
    </div>
  );
}

export default StaffingControls;

