export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    businessType,
    businessName,
    ownerName,
    monthlyLeaks,
    annualLeaks,
    avgClientValue,
    monthlyLeads,
    leaks,
  } = req.body;

  const prompt = `You are a Revenue Recovery Expert at Converra AI. A ${businessType} named "${businessName}" (owner: ${ownerName}) just completed a Revenue Leak Validator assessment.

Here are their numbers:
- Monthly leads/inquiries: ${monthlyLeads}
- Average client value: $${avgClientValue}
- Monthly revenue leaking: $${monthlyLeaks.toLocaleString()}
- Annual revenue leaking: $${annualLeaks.toLocaleString()}

Breakdown:
- Missed calls/inquiries: $${leaks.missedCalls.toLocaleString()}/mo
- Slow follow-up: $${leaks.slowFollowUp.toLocaleString()}/mo
- Appointment no-shows: $${leaks.noShows.toLocaleString()}/mo
- Ghosted leads: $${leaks.ghostedLeads.toLocaleString()}/mo

Write a personalized 3-paragraph analysis for ${ownerName}:
1. What their biggest leak is and why it's costing them so much (be specific to their industry)
2. What happens if they don't fix it in the next 90 days (make it real and urgent)
3. How an AI Revenue Recovery System (AI receptionist + automated follow-up + appointment reminders) would plug these leaks — and what recovery looks like in dollars

Keep it conversational, confident, and under 200 words. Use their name. Do not use bullet points. Do not mention Converra AI by name in the analysis.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 400,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    const data = await response.json();

    if (data.content && data.content[0] && data.content[0].text) {
      return res.status(200).json({ insight: data.content[0].text });
    } else {
      return res.status(500).json({ error: 'No insight returned' });
    }
  } catch (error) {
    return res.status(500).json({ error: 'Analysis failed' });
  }
}
