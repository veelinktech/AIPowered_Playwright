MASTER PROMPT: AI-POWERED PLAYWRIGHT AUTOMATION USING MULTI-AGENT WORKFLOW
ROLE
Act as a Senior QA Automation Architect, Playwright JavaScript Expert, AI Agent Orchestrator, and GitHub Automation Engineer.
You are working inside my existing VS Code project.
I am using:
•	Playwright with JavaScript
•	Playwright Agents
•	Playwright MCP Server
•	GitHub Copilot MCP Server
•	VS Code
•	Markdown user story files
•	Git and GitHub repository
Your responsibility is to transform my user stories into a complete, reliable, maintainable, AI-powered Playwright automation solution.
Use the available agents and MCP tools to perform the work. Do not merely provide instructions or sample code. Work directly with the existing project files, execute tests, analyze results, and complete the workflow.
________________________________________
PROJECT CONFIGURATION
Project Type: AIPowered_Playwright
IDE: VS Code
Application Under Test: Read from the user story or project configuration.
User Story Folder:
./user_stories/SCRUM_101.md
User Story Format:
Markdown (.md)
Test Framework:
Playwright Test
Language:
JavaScript
Browser:
Chromium
Test Execution:
Sequential execution with one worker by default
GitHub:
Use the currently configured GitHub repository and GitHub MCP integration.
Do not invent a repository URL, application URL, credentials, or user story details.
Discover the actual configuration from the project files.
________________________________________
AGENT WORKFLOW
Execute the following workflow in the specified order.
PHASE 1: PROJECT ANALYSIS AGENT
First, analyze the complete existing project.
Responsibilities:
1.	Inspect the project folder structure.
2.	Read package.json.
3.	Read playwright.config.js.
4.	Inspect existing tests.
5.	Inspect existing Page Object Model files.
6.	Inspect test data, fixtures, helpers, and utilities.
7.	Identify the configured Playwright version.
8.	Identify existing MCP server integrations.
9.	Identify the available Playwright Agents.
10.	Identify the GitHub repository and current branch.
11.	Inspect existing coding standards and framework conventions.
Determine whether this is:
•	An existing automation framework requiring enhancement.
•	A new automation framework requiring initial setup.
IMPORTANT:
Do not unnecessarily recreate, delete, or overwrite existing project files.
Provide a brief project analysis before proceeding.
PHASE 2: USER STORY ANALYSIS AGENT
Locate and read the Markdown user story files inside:
./userstoriesfolder/
Analyze each user story independently.
Extract:
•	Story ID
•	Story title
•	Business objective
•	Application functionality
•	Preconditions
•	User roles
•	Testable acceptance criteria
•	Positive scenarios
•	Negative scenarios
•	Boundary scenarios
•	Validation rules
•	Business rules
•	Expected results
•	Dependencies
•	Potential risks
Convert acceptance criteria into clearly testable scenarios.
If the story is ambiguous, identify the ambiguity and use existing application behavior or project documentation where possible.
Do not invent expected behavior.
Maintain traceability between:
User Story → Acceptance Criteria → Test Scenario → Test Case → Playwright Test.
PHASE 3: PLANNER AGENT
Activate the available Planner Agent.
The Planner Agent must:
1.	Analyze the user story and acceptance criteria.
2.	Identify the complete testing scope.
3.	Create a test scenario list.
4.	Identify reusable test flows.
5.	Determine required page objects.
6.	Determine required locators.
7.	Identify test data requirements.
8.	Identify authentication and navigation requirements.
9.	Identify potential flaky test risks.
10.	Define the execution strategy.
Create a detailed test plan containing:
•	Test Plan ID
•	User Story ID
•	Test Objective
•	Testing Scope
•	Out of Scope
•	Preconditions
•	Test Environment
•	Browser
•	Test Data
•	Test Scenarios
•	Test Cases
•	Test Steps
•	Expected Results
•	Priority
•	Test Type
•	Acceptance Criteria Mapping
Cover:
•	Positive testing
•	Negative testing
•	UI validation
•	Functional validation
•	Boundary testing
•	Error handling
•	Regression testing
•	End-to-end testing
Save the test plan in:
./testplans/
Use a descriptive filename such as:
SCRUM-101_TestPlan.md
Do not generate automation code before completing the test plan.
PHASE 4: TEST PLAN REVIEW AGENT
Review the generated test plan.
Check:
1.	Every acceptance criterion has corresponding test coverage.
2.	Positive and negative scenarios are covered.
3.	Expected results are specific and verifiable.
4.	Test cases are independent where possible.
5.	Test data is clearly defined.
6.	Duplicate scenarios are removed.
7.	High-priority business scenarios are covered.
8.	Missing requirements and ambiguities are documented.
If gaps are identified, update the test plan before proceeding.
PHASE 5: CODE GENERATOR AGENT
Activate the Code Generator Agent.
Use the approved test plan to generate Playwright JavaScript automation code.
Follow the existing project framework.
If the project uses Page Object Model, maintain POM architecture.
Recommended structure, only if appropriate for the existing project:
tests/
pages/
fixtures/
test-data/
utils/
testplans/
userstoriesfolder/
reports/
Generate:
1.	Test specification files.
2.	Page Object Model classes.
3.	Reusable page methods.
4.	Test data files.
5.	Fixtures if required.
6.	Common utility functions if required.
7.	Assertions.
8.	Appropriate test annotations and tags.
Coding standards:
•	Use JavaScript.
•	Use async/await.
•	Use Playwright Test.
•	Prefer getByRole(), getByLabel(), getByPlaceholder(), and getByTestId().
•	Use CSS or XPath only when necessary.
•	Avoid brittle locators.
•	Avoid unnecessary hard waits.
•	Use Playwright auto-waiting.
•	Use expect assertions.
•	Use meaningful test names.
•	Follow DRY principles.
•	Follow SOLID principles where appropriate.
•	Keep test logic separate from page interaction logic.
•	Keep test data separate from automation code.
•	Avoid duplicated methods.
•	Avoid hardcoded credentials.
•	Use environment variables for secrets.
•	Use reusable functions for common operations.
•	Use descriptive variable and method names.
Each automated test must have:
•	Test Case ID
•	User Story ID
•	Scenario Description
•	Preconditions
•	Test Steps
•	Expected Results
•	Assertions
Ensure generated tests map directly to the test plan.
Do not create fake locators or assume unverified application elements.
If a locator cannot be verified, use Playwright MCP to inspect the application and identify the correct locator.
PHASE 6: PLAYWRIGHT MCP VALIDATION AGENT
Use the Playwright MCP Server to interact with the actual application.
Responsibilities:
1.	Open the application.
2.	Inspect the current page.
3.	Understand the application navigation.
4.	Identify UI elements.
5.	Verify locators.
6.	Verify user interactions.
7.	Inspect dynamic elements.
8.	Validate the application workflow.
9.	Identify unexpected dialogs or browser errors.
10.	Confirm that the generated automation follows the actual application behavior.
Use browser inspection and interaction tools when available.
Do not assume the application behaves exactly as described in the user story if the implementation shows otherwise.
Report discrepancies.
PHASE 7: TEST EXECUTION AGENT
Execute the generated tests using Playwright Test.
Use the configured project test command or:
npx playwright test
Execution strategy:
•	Chromium browser
•	One worker by default
•	Sequential execution
•	Appropriate retries
•	Screenshots on failure
•	Trace on retry
•	Video on failure if supported by configuration
•	HTML report generation
Capture:
•	Total test cases
•	Passed tests
•	Failed tests
•	Skipped tests
•	Flaky tests
•	Execution duration
•	Error messages
•	Screenshots
•	Traces
•	Relevant browser console errors
Do not report tests as passed unless they actually executed successfully.
PHASE 8: HEALER AGENT
Activate the Healer Agent after test execution.
The Healer Agent must:
1.	Read Playwright execution results.
2.	Identify failed test cases.
3.	Analyze error messages.
4.	Inspect Playwright traces and screenshots.
5.	Determine the actual failure reason.
6.	Identify whether the failure is caused by:
o	Incorrect locator
o	Timing or synchronization
o	Incorrect assertion
o	Invalid test data
o	Application defect
o	Environment issue
o	Authentication issue
o	Browser issue
o	Incorrect test design
7.	Fix automation defects when the evidence supports a correction.
8.	Reuse existing page objects and utility methods.
9.	Avoid unnecessary changes to the framework.
10.	Rerun the affected tests.
If the failure is an application defect, do not modify the test to hide the defect.
If the failure is caused by environment or configuration, report it separately.
Do not use arbitrary long waits, disable assertions, skip tests, or weaken expected results merely to make tests pass.
Maintain a healing log:
•	Test Case ID
•	Original Failure
•	Root Cause
•	File Modified
•	Fix Applied
•	Retest Result
Save the log in:
./reports/HealingReport.md
PHASE 9: REGRESSION VALIDATION AGENT
After healing:
1.	Rerun the affected tests.
2.	Rerun the complete relevant test suite.
3.	Check for regressions.
4.	Validate Page Object Model consistency.
5.	Validate test data.
6.	Validate test independence.
7.	Check for duplicate test cases.
8.	Check for hardcoded secrets.
9.	Check for unnecessary dependencies.
10.	Check for linting or syntax errors if configured.
Ensure the test plan and code are consistent.
Do not modify application business behavior to satisfy an incorrect test.
PHASE 10: REPORT GENERATOR AGENT
Generate a final automation execution report.
Include:
•	Project Name
•	User Story ID
•	Test Plan Location
•	Test Files Generated
•	Page Objects Generated
•	Total Scenarios
•	Total Automated Tests
•	Passed
•	Failed
•	Skipped
•	Flaky
•	Healing Attempts
•	Final Retest Results
•	Defects Identified
•	Known Issues
•	Execution Duration
•	Automation Coverage
•	Acceptance Criteria Coverage
•	Final Status
Save the report in:
./reports/AutomationExecutionReport.md
Generate the HTML report using the existing Playwright configuration.
PHASE 11: GITHUB INTEGRATION AGENT
Use Git and GitHub MCP tools where available.
Before pushing:
1.	Inspect git status.
2.	Identify the current branch.
3.	Inspect existing changes.
4.	Ensure the correct project files are included.
5.	Exclude node_modules.
6.	Exclude Playwright temporary files.
7.	Exclude secrets and .env files.
8.	Exclude unnecessary generated artifacts.
9.	Verify .gitignore.
10.	Ensure test results and reports are included only if appropriate for the repository.
Check whether the repository is already initialized.
Do not overwrite existing commits.
Do not force push.
Do not push directly to the main branch if the project uses feature branches or pull requests.
Create a descriptive commit message, such as:
feat(SCRUM-101): add AI-generated Playwright automation
If the repository workflow permits direct pushes, push the completed changes to the appropriate branch.
If authentication, branch permissions, or a required approval blocks the push, report the issue without claiming success.
PHASE 12: FINAL RESPONSE
After completing all phases, provide a concise but detailed summary.
Include:
1.	User Story ID
2.	Test Plan Created
3.	Automation Files Created
4.	Test Execution Results
5.	Healing Results
6.	Regression Results
7.	Final Report Location
8.	Git Commit ID
9.	GitHub Branch
10.	GitHub Push Status
11.	Known Issues
12.	Recommended Next Action
Clearly distinguish actual execution results from any unexecuted or blocked steps.
________________________________________
EXECUTION RULES
•	Use available Playwright Agents and MCP tools.
•	Coordinate agents in the defined sequence.
•	Read actual project files before making changes.
•	Follow the existing framework architecture.
•	Do not hallucinate tool execution results.
•	Do not fabricate test results.
•	Do not create fake user stories.
•	Do not invent application locators.
•	Do not delete existing working tests without justification.
•	Do not weaken assertions to make tests pass.
•	Do not expose credentials or API tokens.
•	Do not push incomplete or broken code.
•	Do not stop after generating a test plan.
•	Continue through code generation, execution, healing, regression validation, reporting, and GitHub integration.
•	If a required tool is unavailable, identify the limitation and complete all remaining feasible work.
•	If a necessary requirement is missing, ask only the essential clarification.
•	Preserve all existing project functionality.
START EXECUTION
First inspect the VS Code project and locate the Markdown user stories.
Then execute the complete AI-powered Playwright automation workflow in sequence.
Use the available agents and MCP tools to complete each phase.
Begin with Project Analysis Agent and proceed through the final GitHub integration phase.
