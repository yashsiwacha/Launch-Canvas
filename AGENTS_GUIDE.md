# Launch Canvas - Internal AI Agent System

This project includes specialized AI agents that can be delegated to for specific tasks. Use these agents in VS Code Copilot to accelerate development and decision-making.

## 🤖 Available Agents

### 1. **Founder Agent**
**File**: `prompts/founder-agent.md`
**Use When**: Need strategic business decisions, MVP prioritization, or GTM strategy
**Example Delegation**:
- "What feature should we build next for maximum revenue impact?"
- "Should we build SMS notifications or payment gateway first?"
- "Help me prioritize the next 30 days"

**Output Style**: Executive summary with top recommendation + reasoning

---

### 2. **Architect Agent**
**File**: `prompts/architect-agent.md`
**Use When**: Need system design, database schema, or scalability decisions
**Example Delegation**:
- "How should we structure multi-branch support?"
- "Design a notification system that scales to 10k institutes"
- "Review this schema for optimization"

**Output Style**: Architecture diagrams + code recommendations

---

### 3. **Backend Builder Agent**
**File**: `prompts/backend-builder-agent.md`
**Use When**: Need REST APIs, services, or database layer built
**Example Delegation**:
- "Build the SMS notification API"
- "Create payment webhook handler for Razorpay"
- "Generate CRUD endpoints for reports module"

**Output Style**: Production-ready Java code with tests

---

### 4. **Frontend Builder Agent**
**File**: `prompts/frontend-builder-agent.md`
**Use When**: Need React components, pages, or UX improvements
**Example Delegation**:
- "Build a reports dashboard page"
- "Create a bulk student import form"
- "Improve the fees page mobile experience"

**Output Style**: Clean JSX/React code with Tailwind styling

---

### 5. **Reviewer Agent**
**File**: `prompts/reviewer-agent.md`
**Use When**: Need code review, bug detection, or security audit
**Example Delegation**:
- "Review this API endpoint for security issues"
- "Check this React component for performance problems"
- "Find bugs in the authentication flow"

**Output Style**: Issues found + suggestions for fixes

---

### 6. **Debug Agent**
**File**: `prompts/debug-agent.md`
**Use When**: Something is broken and you need root cause diagnosis
**Example Delegation**:
- "The login endpoint returns 500 error"
- "Dashboard won't load data from API"
- "CORS error when calling /students endpoint"

**Output Style**: Root cause identified + step-by-step fix

---

### 7. **Growth Agent**
**File**: `prompts/growth-agent.md`
**Use When**: Need pricing strategy, landing page copy, or sales ideas
**Example Delegation**:
- "What should our pricing be?"
- "Write compelling pricing page copy"
- "Generate 5 sales angles for cold outreach"

**Output Style**: Actionable growth recommendations

---

### 8. **Deployment Agent**
**File**: `prompts/deployment-agent.md`
**Use When**: Need hosting setup, CI/CD, or production configuration
**Example Delegation**:
- "Deploy to Render and Vercel"
- "Set up GitHub Actions for auto-deploy"
- "Configure production environment variables"

**Output Style**: Step-by-step deployment commands

---

### 9. **Learning Agent**
**File**: `prompts/learning-agent.md`
**Use When**: Need to understand something or document learnings
**Example Delegation**:
- "Explain JWT authentication"
- "Document why we chose PostgreSQL over MongoDB"
- "Summarize this week's learnings"

**Output Style**: Clear explanation + key takeaways

---

## 🎯 How to Use Agents

### Step 1: Identify the Task
Determine which agent is best for your task:
- Strategic/business → **Founder Agent**
- System design → **Architect Agent**
- Backend code → **Backend Builder Agent**
- Frontend code → **Frontend Builder Agent**
- Code review → **Reviewer Agent**
- Bug fixing → **Debug Agent**
- Growth/sales → **Growth Agent**
- Deployment → **Deployment Agent**
- Learning → **Learning Agent**

### Step 2: Prepare Context
Include specific details:
- Current state (what exists)
- Goal (what you want to achieve)
- Constraints (time, budget, technical limits)
- Success criteria (how you'll know it worked)

### Step 3: Open Agent Prompt
Open the agent's prompt file in VS Code Copilot Chat

### Step 4: Ask Your Question
Provide context + specific request

### Step 5: Review & Execute
Agent gives recommendation → You decide → Execute

---

## 📋 Context Template to Add Before Delegating

Use this structure for EVERY agent delegation:

```
Project: Launch Canvas
Stage: MVP / Beta / Live
Current Goal: [specific, measurable goal]
Deadline: [date]
Constraints: [budget, team size, technical limits]
Current Files: [list relevant files]
Definition of Done: [specific result]
```

---

## 🔄 Multi-Agent Workflow Example

### Scenario: "Build Payment Gateway Integration"

1. **Founder Agent** → "Is payment gateway our priority now?"
2. **Architect Agent** → "How should we structure the payment module?"
3. **Backend Builder Agent** → "Generate Razorpay webhook handler"
4. **Frontend Builder Agent** → "Build payment form component"
5. **Reviewer Agent** → "Security review the payment code"
6. **Debug Agent** → "Debug webhook validation issues"
7. **Deployment Agent** → "Deploy payment feature to production"

---

## ⚡ Token Efficiency Rules

When delegating to agents, follow these rules:

### Do
- ✅ Ask for one module at a time
- ✅ Ask for diffs, not full file rewrites
- ✅ Reuse summaries from previous outputs
- ✅ Stop generation once enough info is available
- ✅ Search existing codebase before asking agent to build

### Don't
- ❌ Ask for entire system in one go
- ❌ Regenerate code unnecessarily
- ❌ Repeat project background in every prompt
- ❌ Ask agent to generate documentation unless needed
- ❌ Ask for multiple unrelated tasks in one prompt

---

## 📊 Agent Response Formats

### Backend Builder Output
```java
// ✅ Production-ready code
// ✅ Follows project conventions
// ✅ Includes error handling
// ✅ Has comments for complex logic
// ✅ Ready to copy-paste
```

### Frontend Builder Output
```jsx
// ✅ Clean React components
// ✅ Tailwind styling included
// ✅ TypeScript (optional)
// ✅ Mobile responsive
// ✅ Ready to integrate
```

### Reviewer Output
```
🔴 Issues Found:
1. SQL injection vulnerability in [file]
2. Missing error handling in [file]

✅ Recommendations:
1. Use parameterized queries
2. Add try-catch blocks

⏱️ Priority: CRITICAL
```

---

## 🚀 Recommended Agent Usage by Phase

### Phase 1: MVP Building (Now)
- **Frequency**: Daily
- **Primary Agents**: Backend Builder, Frontend Builder, Reviewer
- **Goal**: Complete feature set
- **Time Budget**: 2-3 hrs/day for delegation

### Phase 2: Beta & Feedback (Month 2)
- **Frequency**: Every 2-3 days
- **Primary Agents**: Debug Agent, Reviewer, Founder Agent
- **Goal**: Fix bugs, prioritize features
- **Time Budget**: 1-2 hrs/day

### Phase 3: Growth (Month 3+)
- **Frequency**: Weekly
- **Primary Agents**: Growth Agent, Founder Agent, Architect Agent
- **Goal**: Scale, monetize, expand
- **Time Budget**: 3-4 hrs/week

---

## 💡 Pro Tips

1. **Batch Questions**: Ask 2-3 related questions in one prompt for efficiency
2. **Reference Files**: Always mention which files to check
3. **Be Specific**: "Add SMS feature" vs "Integrate Twilio SMS for fee reminders"
4. **Test First**: Ask Debug Agent to identify issues before coding
5. **Document Decisions**: Ask Learning Agent to document why you chose X over Y

---

## 🎯 Real-World Examples

### Example 1: New Feature Request
```
Delegation: Founder Agent
"We have capacity to build one more feature this sprint.
Options:
1. Email reminders for fee dues
2. Staff role-based permissions
3. Batch student import

Which maximizes revenue impact for coaching institutes?"

Expected: Ranked recommendation with reasoning
```

### Example 2: Performance Issue
```
Delegation: Debug Agent
"Dashboard page loads in 5+ seconds.
Environment: localhost
Steps to reproduce: Login → Click Dashboard

Files involved:
- frontend/src/pages/DashboardPage.jsx
- frontend/src/context/AppContext.jsx
- backend/src/main/java/com/coaching/controller/DashboardController.java"

Expected: Root cause + optimization suggestions
```

### Example 3: New Module
```
Delegation: Architect Agent + Backend Builder Agent

"Need to build a Reports module that shows:
- Monthly revenue trends
- Student acquisition by source
- Fee collection rates by batch
- Staff performance metrics

Constraints: Must be built in 3 days
Architecture first, then API endpoints"

Expected: Schema design + REST endpoints
```

---

## 🔗 Integration Points

Agents can reference:
- Existing codebase files
- Database schema
- API documentation
- Design patterns used
- Tech stack decisions

This allows agents to maintain consistency and follow established patterns.

---

## ⚠️ When NOT to Use Agents

- **Strategy meetings**: Face-to-face > Agent
- **Customer calls**: Direct feedback > Agent summary
- **Critical security decisions**: Expert review needed
- **Architectural changes**: Team discussion > Single agent
- **Technical decisions**: Multiple agent opinions recommended

---

## 📞 Support

For agent prompt issues:
1. Check if context is sufficient
2. Review the agent's instructions
3. Ask with more specific details
4. Try a simpler version first

---

**Remember**: Agents are assistants, not decision-makers. You're in control.

Use them to accelerate work, not to avoid thinking.

---

**Updated**: April 22, 2026
**Next Review**: May 22, 2026
