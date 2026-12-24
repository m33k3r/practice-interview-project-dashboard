# Keep the dashboard fast as the portfolio grows

The list gets slower with every new project. Inspect SQL for GET /api/projects before changing code.

- Show the SELECT count before and after with 1 and 20 projects, excluding schema and transaction queries. Use logs or instrumentation.
- Keep SELECT count constant as projects grow. Preserve ordering, response shape, pinning and projects with no milestones.
- Cover empty, mixed and complete projects in request tests. Show “No milestones” instead of 0% for empty projects in the UI.
- Explain the memory cost of your solution. No cache or pagination required.

## Timebox

Allow 60 minutes after setup. Spend about 10 minutes exploring, 35 implementing,
10 testing and 5 walking through your changes. Add focused automated coverage,
demonstrate the user flow and explain one tradeoff or remaining risk.
Keep unrelated functionality intact. No deployment or authentication work is needed.
