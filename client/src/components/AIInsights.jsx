function AIInsights({ dashboard }) {
  const insights = [];

  if (dashboard.criticalIssues > 10) {
    insights.push(
      "High number of critical issues need immediate attention."
    );
  }

  if (dashboard.reported > dashboard.resolved) {
    insights.push(
      "Resolution rate is lower than reporting rate."
    );
  }

  if (
    dashboard.topCategories &&
    dashboard.topCategories.length
  ) {
    insights.push(
      `${dashboard.topCategories[0]._id} is the most reported issue.`
    );
  }

  return (
    <div className="bg-blue-50 rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-4">
        🤖 AI Insights
      </h2>

      <ul className="space-y-3">

        {insights.map((item, index) => (
          <li key={index}>
            • {item}
          </li>
        ))}

      </ul>

    </div>
  );
}

export default AIInsights;