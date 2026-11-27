# FootInTheDoor Software Specification Doc

Last Change: Nov 25, 2026

- First pass for the specification: the user classes, the requirements grouped into systems with IDs, and how those systems interact.

## User Classes

Two groups of people use the product. In the generalized product, each class repeats once per seller organization.

### Physical actors

| Class | Who | Main goals | Systems they use | Technical level |
| --- | --- | --- | --- | --- |
| Sales Representative ("sales rep") | Primary user. Jared's sales teams at Sanbor, and equivalent teams at other NMSDC companies | Decide which companies to contact first, who to contact, and why now. Re-rank by capability. Export results for outreach | SYS4, SYS6 | Works in spreadsheets and email, assumed to not be a developer |
| Marketing Analyst *(proposed role, ask Curt and Jared if this would be useful)* | Prepares and maintains the data the tool runs on, such as Jared's marketing team, | Load the target company spreadsheet, fix flagged rows, keep capability categories current, check why companies ranked as they did | SYS1, SYS4 | Works in spreadsheets, assumed to not be a developer |

Question, should Curt/NMSDC admin have a "role"

### System actors

The system actors are the seven systems defined in the next section, plus one outside actor: **public information sources**, such as company websites, press releases, news, and job postings. The tool reads from these sources (as well as others that need to be decided on) but does not control them.

## Systems and Requirement IDs

Every requirement has an ID (REQ1-REQ22) and belongs to exactly one of seven systems (SYS1 to SYS7). The requirement wording below is unchanged from your list.

### The seven systems

| System | What it does | Requirements | Main user |
| --- | --- | --- | --- |
| SYS1 Input & Configuration | Accepts the target company spreadsheet, checks it, and lets users manage fit/capability categories | REQ1–REQ3 | Marketing Analyst |
| SYS2 Contacts & Roles | Identifies target roles by department and facility, finds named contacts when possible, and keeps the NMSDC entry-point contact separate | REQ7–REQ10 | Sales Rep, through profiles |
| SYS3 Buying Triggers | Finds triggers with a date, source, and opportunity explanation, and scores each for recency and strength | REQ11, REQ12, REQ20, REQ21 | Sales Rep, through profiles |
| SYS4 Scoring & Prioritization | Combines fit and trigger scores into the ranked list, supports filter/re-rank, and explains the ranking | REQ4–REQ6, REQ22 | Sales Rep, Marketing Analyst |
| SYS5 Opportunity & Outreach | Classifies each company as a confirmed opportunity or potential need and recommends a next step | REQ13, REQ14 | Sales Rep, through profiles |
| SYS6 Profiles & Export | Builds one profile per company and exports the list and profiles | REQ15, REQ16 | Sales Rep |
| SYS7 Evidence & Data Integrity | Applies the sourcing rules to every fact, citations, "none found" statements, and allowed sources | REQ17–REQ19 | All |

### Requirement register

| ID | Requirement | Priority | System |
| --- | --- | --- | --- |
| REQ1 | System accepts a spreadsheet of target company data (fit by capability, NMSDC contact, Industry/Sector, OEM/Manufacturer type, and a list of facilities/sources) | Must | SYS1 |
| REQ2 | System verifies input and reports rows with missing or malformed fields | Must | SYS1 |
| REQ3 | Fit/Capability categories can be added or edited by the user | Should | SYS1 |
| REQ4 | System produces a prioritized, scored list of companies based on overall fit | Must | SYS4 |
| REQ5 | User can filter/re-rank the list by one or more specific capabilities | Must | SYS4 |
| REQ6 | Each scoring provides additional information about why it was prioritized where it was, so the user can see why it was ranked where it was. Helpful for evaluating companies ranked close together | Should | SYS4 |
| REQ7 | For each company, the system identifies specific target roles to approach | Must | SYS2 |
| REQ8 | When facility data is available, Target roles are tied to a specific department and location/facility | Must | SYS2 |
| REQ9 | If a named contact is found, the system shows contact information and its source, marked as either verified or unverified | Should | SYS2 |
| REQ10 | The NMSDC corporate contact is shown only as an entry point and kept visibly distinct from any new contacts identified | Should | SYS2 |
| REQ11 | System identifies specific buying triggers for a company or facility, and provides a date and source | Must | SYS3 |
| REQ12 | Each trigger includes a short explanation of how it could become an opportunity for a specific capability | Should | SYS3 |
| REQ13 | Each company is classified as a confirmed opportunity, or a potential need, with reasoning provided | Must | SYS5 |
| REQ14 | For each company, the system recommends a next step to begin outreach based on an identified trigger | Should | SYS5 |
| REQ15 | The system presents one profile per company that combines fit, target roles/contacts, buying triggers, opportunity classification, and a recommended next step | Must | SYS6 |
| REQ16 | The systems output list/profiles should be exportable to a spreadsheet/document. | Must | SYS6 |
| REQ17 | Every fact shown (contacts, triggers, facilities, etc) cites a source | Must | SYS7 |
| REQ18 | When no contact or trigger is found, the system says so | Must | SYS7 |
| REQ19 | The system can only use the provided input spreadsheet/publicly available information. | Must | SYS7 |
| REQ20 | Buying triggers are given a recency and strength score | Must | SYS3 |
| REQ21 | System provides source/evidence of these buying triggers | Must | SYS3 |
| REQ22 | Buying trigger recency and strength impact fit scoring. Stronger and more recent triggers increase prioritization for a target company | Must | SYS4 |

## Interactions

**Data Flow diagram between systems here**

| # | From → to | What passes | Requirements |
| --- | --- | --- | --- |
| 1 | Marketing analyst ↔ SYS1 | Analyst uploads the spreadsheet and category changes; SYS1 returns a validation report | REQ1, REQ2, REQ3 |
| 2 | Public information sources → SYS2, SYS3 | Public information about roles, people, and company news | REQ19 |
| 3 | SYS1 → SYS2, SYS3 | Validated company rows: facilities, NMSDC contact, capability fit | REQ1, REQ8, REQ10 |
| 4 | SYS1 → SYS4 | Fit by capability for each company | REQ4, REQ5 |
| 5 | SYS3 → SYS4 | Trigger recency and strength scores | REQ20, REQ22 |
| 6 | SYS2, SYS3 → SYS5 | Target roles and contacts; triggers with evidence | REQ13, REQ14 |
| 7 | SYS4 → SYS5 | Scored companies | REQ13, REQ14 |
| 8 | SYS5 → SYS6 | Classification with reasoning, and the recommended next step | REQ13, REQ14, REQ15 |
| 9 | SYS4 → SYS6 | Ranked list with score explanations | REQ4, REQ6, REQ15 |
| 10 | SYS2, SYS3 → SYS6 | Target roles, contacts, and triggers, each with its source | REQ7, REQ8, REQ9, REQ11, REQ15 |
| 11 | SYS6 → Sales rep | One profile per company, the ranked list, and the export file | REQ15, REQ16 |
| 12 | Sales rep → SYS4 | Request to filter or re-rank by capability, and to see why a company ranked where it did | REQ5, REQ6 |

SYS7 applies inside SYS2, SYS3, SYS5, and SYS6 (REQ17 to REQ19).

## Detailed System Requirements
### SYS6: Profiles & Export

#### Feature 1: View Company Profile - REQ15

##### Description and Priority

The user views a profile that brings together the available information
about a target company, including fit, contacts, buying triggers,
opportunity classification, and a recommended next step.

**Priority:** Must

##### Stimulus/Response Sequence

**Precondition:** The target company exists in the system.

1. The user selects a company from the target list.
2. The system displays the company's profile and available information.
3. The user selects a source reference.
4. The system displays or opens the associated source information.

**Postcondition:** The user can review the company's information and
supporting evidence.

**Abnormal paths:**
- If the profile cannot be loaded, the system displays an error message.
- If a contact or buying trigger has not been found, the profile indicates
  that no contact or trigger was found, as required by REQ18.

##### Functional Requirements

- **REQ15:** The system shall present one profile per company that combines
  fit, target roles and contacts, buying triggers, opportunity classification,
  and a recommended next step.
- The system shall display source references for profile information in
  accordance with REQ17.
- The system shall distinguish the NMSDC entry-point contact from newly
  identified contacts in accordance with REQ10.

**Open questions:** Which profile fields are required for the initial
release? How should the interface distinguish research pending from
research completed with no finding?


#### Feature 2: Export Company Information - REQ16

##### Description and Priority

The user exports the target company list or company information for use
outside the application.

**Priority:** Must

##### Stimulus/Response Sequence

**Precondition:** Company information is available to export.

1. The user selects an export action.
2. The system prepares an export containing the applicable company
   information.
3. The system provides the export file to the user.

**Postcondition:** The user has an export file for use outside the
application.

**Abnormal path:** If the export cannot be completed, the system informs
the user that the export failed.

##### Functional Requirements

- **REQ16:** The system shall allow the output list and company profiles
  to be exported to a spreadsheet or document.
- The team shall define which fields and source references are included
  in each export.

**Open questions:** Does export apply to the filtered list, an individual
profile, or both? Are CSV and PDF both required? How should missing and
unverified information appear?

## Proposed Technology Stack

FootInTheDoor will be developed as a web application. Users will interact
with the system through a web browser. The frontend will communicate with
a backend that processes requests and manages access to stored data.

| Area | Technology | Purpose | Status |
| --- | --- | --- | --- |
| Frontend | React with TypeScript | Build the user interface, including the target list, company profiles, filters, and import/export interactions | Confirmed |
| Page structure and styling | HTML and CSS | Provide the structure, layout, and visual styling of the web application | Confirmed |
| Backend | .NET with C# | Implement server-side functionality and provide data to the frontend | Confirmed |
| Web API | ASP.NET Core | Proposed framework for communication between the frontend and backend | Proposed |
| API Documentation | Swagger UI | Formatted documentation of readable API response bodies for frontend development | Confirmed |
| Database | To be determined; PostgreSQL and SQLite are options for consideration | Store company records, contacts, buying triggers, scores, and source information | Undecided |
| Version control | Git and GitHub | Manage source code, track changes, and support team collaboration | Planned |
| Development environment | Visual Studio Code or another suitable editor | Allow team members to develop and maintain the application | Individual preference |
| Research and AI tools | To be determined | Support research or analysis if those capabilities are included in the approved scope | Undecided |
| Hosting and deployment | To be determined | Make the application available to its intended users | Undecided |

### Relationship to Existing Prototypes

The repository contains three stakeholder prototypes: a ranked prospect
dashboard, a company profile workspace, and a buying-signal inbox. These
prototypes were created with HTML, CSS, and JavaScript and illustrate
possible user workflows and interface layouts.

The prototypes use placeholder data and do not currently provide a
persistent database or backend. They will serve as references for the
React and TypeScript frontend, with the final interface informed by
team and stakeholder feedback.

### Open Technical Decisions

The team will select the database, hosting environment, testing tools,
and any research or AI services during system design. The frontend and
backend developers will also define the data exchanged through the API,
including how company profiles, validation errors, and source references
are represented.
