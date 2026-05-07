export const parseTimeToMinutes = (timeValue = "") => {
  const value = timeValue.trim().toLowerCase();

  if (!value) {
    return 0;
  }

  const hourMatch = value.match(/(\d+(?:\.\d+)?)\s*h/);
  const minuteMatch = value.match(/(\d+(?:\.\d+)?)\s*m/);

  if (hourMatch || minuteMatch) {
    const hours = hourMatch ? Number(hourMatch[1]) * 60 : 0;
    const minutes = minuteMatch ? Number(minuteMatch[1]) : 0;
    return Math.round(hours + minutes);
  }

  const rawNumber = Number.parseFloat(value);
  return Number.isNaN(rawNumber) ? 0 : Math.round(rawNumber);
};

export const buildBaseAnalysis = (logs) => {
  const totalLogs = logs.length;
  const completedLogs = logs.filter((log) => log.status === "completed");
  const failedLogs = logs.filter((log) => log.status === "failed");
  const pendingLogs = logs.filter((log) => log.status === "pending");

  const totalMinutes = completedLogs.reduce(
    (sum, log) => sum + parseTimeToMinutes(log.actualTime || log.plannedTime),
    0
  );
  const averageMinutes = completedLogs.length
    ? Math.round(totalMinutes / completedLogs.length)
    : 0;

  const completionRate = totalLogs ? Math.round((completedLogs.length / totalLogs) * 100) : 0;
  const failureRate = totalLogs ? Math.round((failedLogs.length / totalLogs) * 100) : 0;
  const consistency = completionRate >= 75 ? "High" : completionRate >= 45 ? "Medium" : "Low";

  const reasons = failedLogs.map((log) => log.reason?.trim()).filter(Boolean);
  const reasonCounts = reasons.reduce((acc, reason) => {
    const key = reason.toLowerCase();
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const topReasonEntry = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1])[0];
  const topReason = topReasonEntry ? topReasonEntry[0] : "";

  return {
    metrics: {
      totalLogs,
      completed: completedLogs.length,
      failed: failedLogs.length,
      pending: pendingLogs.length,
      completionRate,
      failureRate,
      averageMinutes,
      consistency,
    },
    patterns: {
      strongestSignal: completedLogs[0]?.action || "No completed behavior yet.",
      topFailureReason: topReason || "No failure pattern recorded yet.",
      behavioralTruth:
        completedLogs.length >= failedLogs.length
          ? "Your recent behavior shows stronger follow-through than drop-off."
          : "Your recent behavior shows more friction than follow-through.",
    },
    recentLogs: logs.slice(0, 8),
  };
};

export const buildFallbackAiInsights = ({ metrics, patterns, recentLogs }) => {
  const summary =
    metrics.totalLogs === 0
      ? "There is not enough behavior recorded yet to generate meaningful guidance. Start by logging a few honest actions."
      : metrics.completionRate >= 70
        ? "Your history shows a meaningful level of follow-through. The next step is protecting the conditions that make completion easier."
        : metrics.failureRate >= 50
          ? "Your history shows real friction, not just inconsistency. The most useful move now is reducing the points where tasks collapse."
          : "Your history is mixed. You are not fully stuck, but the pattern is not stable enough yet to trust without adjustment.";

  const focusAreas = [
    {
      title: "Strongest repeatable signal",
      insight: patterns.strongestSignal,
    },
    {
      title: "Main friction source",
      insight: patterns.topFailureReason,
    },
    {
      title: "Current behavioral truth",
      insight: patterns.behavioralTruth,
    },
  ];

  const suggestions = [
    metrics.pending > 3
      ? "Reduce open loops. Too many unresolved tasks weaken honesty and make completion harder."
      : "Keep open loops small. Resolve tasks quickly so your history stays sharp and useful.",
    metrics.averageMinutes > 0
      ? `Protect a repeatable ${metrics.averageMinutes}-minute block, because your completed work already fits that rhythm.`
      : "Start attaching simple time notes to completed work so the system can learn your natural effort pattern.",
    recentLogs.some((log) => log.status === "failed" && log.reason)
      ? "Review failed reasons weekly and remove the most repeated point of friction first."
      : "When a task fails, name the real reason. Clear failure language creates better future guidance.",
  ];

  return {
    summary,
    focusAreas,
    suggestions,
    confidence: metrics.totalLogs >= 8 ? "Medium" : "Low",
    source: "fallback",
  };
};
