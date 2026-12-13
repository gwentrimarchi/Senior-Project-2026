Last Change: Dec 12, 2026

# FootInTheDoor
# Software Requirements Specification

**Version:** 1.0
**Prepared By:** Derrick Borden, Henry Hammer, Eric Makosch, Prashastha Nirwan, Arslan Sanabayev, & Gwen Trimarchi

12-12-2026 

<div style="page-break-after: always;"></div>

### Table of Contents  
**1. Introduction** .................................................................................................................................... 6   
&emsp;1.1 Purpose ....................................................................................................................................... 6  
&emsp;1.2 Document Conventions ............................................................................................................... 6  
&emsp;1.3 Project Scope .............................................................................................................................. 6  
&emsp;1.4 Intended Audience ...................................................................................................................... 6  
**2. Overall Description** ........................................................................................................................ 7  
&emsp;2.1 Product Perspective .................................................................................................................... 7  
&emsp;2.2 Product Features ........................................................................................................................ 7  
&emsp;2.3 User Classes ............................................................................................................................. 7  
&emsp;&emsp;2.3.1 Physical Actors ................................................................................................................ 7  
&emsp;&emsp;2.3.2 System Actors .............................................................................................................. 8  
&emsp;2.4 System IDs ....................................................................................................................... 8  
&emsp;2.5 Requirement IDs ................................................................................................................ 9  
&emsp;2.6 External System Actors ................................................................................................................ 10  
&emsp;2.7 Interactions Between Systems ....................................................................................................... 10  
&emsp;2.8 Design Implementation Constraints ....................................................................................................... 11  
&emsp;&emsp;2.8.1 Application Architecture ..................................................................................................... 12  
&emsp;&emsp;2.8.2 Technology Stack ........................................................................................................... 12  
&emsp;&emsp;2.8.3 Data & Information Restrictions .............................................................................................. 13  
&emsp;&emsp;2.8.4 Input & Output Constraints ....................................................................................................... 13    
&emsp;&emsp;2.8.5 User Interface Constraints .............................................................................................. 13   
&emsp;&emsp;2.8.6 Existing Prototype Limitations .............................................................................................. 13  
&emsp;2.9 Assumptions & Dependencies ................................................................................................................ 13  
&emsp;&emsp;2.9.1 Assumptions ......................................................................................................................... 14  
&emsp;&emsp;2.9.2 Dependencies ......................................................................................................................... 14  
**3. System Features and Requirements** ...................................................................................................... 15  
&emsp;3.1 System 1: Input & Configuration .......................................................................... 15  
&emsp;&emsp;3.1.1 System Feature 1: Accept Target Company Spreadsheet ............................................. 16  
&emsp;&emsp;&emsp;3.1.1.1 Description & Priority ....................................................................... 16   
&emsp;&emsp;&emsp;3.1.1.2 Stimulus/Response Sequences ....................................................................... 16   
&emsp;&emsp;&emsp;3.1.1.3 Functional Requirements ....................................................................... 17  
&emsp;&emsp;3.1.2 System Feature 2: Validate Input Data .......................................................................... 18  
&emsp;&emsp;&emsp;3.1.2.1 Description & Priority ....................................................................... 18    
&emsp;&emsp;&emsp;3.1.2.2 Stimulus/Response Sequences ....................................................................... 18    
&emsp;&emsp;&emsp;3.1.2.3 Functional Requirements ....................................................................... 19  
&emsp;&emsp;3.1.3 System Feature 3: Manage Fit/Capability Categories ........................................................ 19   
&emsp;&emsp;&emsp;3.1.3.1 Description & Priority ....................................................................... 19    
&emsp;&emsp;&emsp;3.1.3.2 Stimulus/Response Sequences ....................................................................... 19   
&emsp;&emsp;&emsp;3.1.3.3 Functional Requirements ....................................................................... 20   
&emsp;3.2 System 2: Contacts and Roles .................................................................................. 20   
&emsp;&emsp;3.2.1 System Feature 1: Identify Target Roles ....................................................................... 22   
&emsp;&emsp;&emsp;3.2.1.1 Description & Priority ....................................................................... 22   
&emsp;&emsp;&emsp;3.2.1.2 Stimulus/Response Sequences ....................................................................... 22   
&emsp;&emsp;&emsp;3.2.1.3 Functional Requirements ....................................................................... 23   
&emsp;&emsp;3.2.2 System Feature 2: Associate Roles with Departments and Facilities ............................ 23  
&emsp;&emsp;&emsp;3.2.2.1 Description & Priority ....................................................................... 23    
&emsp;&emsp;&emsp;3.2.2.2 Stimulus/Response Sequences ....................................................................... 23   
&emsp;&emsp;&emsp;3.2.2.3 Functional Requirements ....................................................................... 24  
&emsp;&emsp;3.2.3 System Feature 3: Identify and Verify Named Contacts ............................................... 24  
&emsp;&emsp;&emsp;3.2.3.1 Description & Priority ....................................................................... 24  
&emsp;&emsp;&emsp;3.2.3.2 Stimulus/Response Sequences ....................................................................... 24  
&emsp;&emsp;&emsp;3.2.3.3 Functional Requirements ....................................................................... 25  
&emsp;&emsp;3.2.4 System Feature 4: Distinguish NMSDC Entry-Point Contacts .................................... 26  
&emsp;&emsp;&emsp;3.2.4.1 Description & Priority ....................................................................... 26   
&emsp;&emsp;&emsp;3.2.4.2 Stimulus/Response Sequences ....................................................................... 26  
&emsp;&emsp;&emsp;3.2.4.3 Functional Requirements ....................................................................... 26  
&emsp;3.3 System 3: Buying Triggers ....................................................................................... 27   
&emsp;&emsp;3.3.1 System Feature 1: Identify Buying Triggers ............................................................... 29  
&emsp;&emsp;&emsp;3.3.1.1 Description & Priority ....................................................................... 29   
&emsp;&emsp;&emsp;3.3.1.2 Stimulus/Response Sequences ....................................................................... 29   
&emsp;&emsp;&emsp;3.3.1.3 Functional Requirements ....................................................................... 30   
&emsp;&emsp;3.3.2 System Feature 2: Explain Trigger Opportunities ...................................................... 30  
&emsp;&emsp;&emsp;3.3.2.1 Description & Priority ....................................................................... 30   
&emsp;&emsp;&emsp;3.3.2.2 Stimulus/Response Sequences ....................................................................... 30   
&emsp;&emsp;&emsp;3.3.2.3 Functional Requirements ....................................................................... 31  
&emsp;&emsp;3.3.3 System Feature 3: Score Trigger Recency and Strength ............................................ 31  
&emsp;&emsp;&emsp;3.3.3.1 Description & Priority ....................................................................... 31   
&emsp;&emsp;&emsp;3.3.3.2 Stimulus/Response Sequences ....................................................................... 31   
&emsp;&emsp;&emsp;3.3.3.3 Functional Requirements ....................................................................... 32  
&emsp;&emsp;3.3.4 System Feature 4: Provide Trigger Evidence ............................................................. 32  
&emsp;&emsp;&emsp;3.3.4.1 Description & Priority ....................................................................... 32   
&emsp;&emsp;&emsp;3.3.4.2 Stimulus/Response Sequences ....................................................................... 33   
&emsp;&emsp;&emsp;3.3.4.3 Functional Requirements ....................................................................... 33  
&emsp;3.4 System 4: Scoring and Prioritization ....................................................................... 35  
&emsp;&emsp;3.4.1 System Feature 1: Generate Prioritized Company List ................................................ 36  
&emsp;&emsp;&emsp;3.4.1.1 Description & Priority ....................................................................... 36   
&emsp;&emsp;&emsp;3.4.1.2 Stimulus/Response Sequences ....................................................................... 36   
&emsp;&emsp;&emsp;3.4.1.3 Functional Requirements ....................................................................... 37   
&emsp;&emsp;3.4.2 System Feature 2: Filter and Re-rank Companies ....................................................... 37  
&emsp;&emsp;&emsp;3.4.2.1 Description & Priority ....................................................................... 37   
&emsp;&emsp;&emsp;3.4.2.2 Stimulus/Response Sequences ....................................................................... 37   
&emsp;&emsp;&emsp;3.4.2.3 Functional Requirements ....................................................................... 38  
&emsp;&emsp;3.4.3 System Feature 3: Explain Company Rankings .......................................................... 38  
&emsp;&emsp;&emsp;3.4.3.1 Description & Priority ....................................................................... 38   
&emsp;&emsp;&emsp;3.4.3.2 Stimulus/Response Sequences ....................................................................... 38   
&emsp;&emsp;&emsp;3.4.3.3 Functional Requirements ....................................................................... 39  
&emsp;&emsp;3.4.4 System Feature 4: Incorporate Buying Triggers into Fit Scoring ............................... 39  
&emsp;&emsp;&emsp;3.4.4.1 Description & Priority ....................................................................... 39   
&emsp;&emsp;&emsp;3.4.4.2 Stimulus/Response Sequences ....................................................................... 39   
&emsp;&emsp;&emsp;3.4.4.3 Functional Requirements ....................................................................... 40  
&emsp;3.5 System 5: Opportunity and Outreach ...................................................................... 40  
&emsp;&emsp;3.5.1 System Feature 1: Classify Company Opportunities ................................................ 41  
&emsp;&emsp;&emsp;3.5.1.1 Description & Priority ....................................................................... 41   
&emsp;&emsp;&emsp;3.5.1.2 Stimulus/Response Sequences ....................................................................... 41   
&emsp;&emsp;&emsp;3.5.1.3 Functional Requirements ....................................................................... 42  
&emsp;&emsp;3.5.2 System Feature 2: Recommend Outreach Next Steps ............................................... 42  
&emsp;&emsp;&emsp;3.5.2.1 Description & Priority ....................................................................... 42   
&emsp;&emsp;&emsp;3.5.2.2 Stimulus/Response Sequences ....................................................................... 42   
&emsp;&emsp;&emsp;3.5.2.3 Functional Requirements ....................................................................... 43  
&emsp;3.6 System 6: Profiles and Export ................................................................................ 43  
&emsp;&emsp;3.6.1 System Feature 1: Generate Company Profiles ........................................................ 44  
&emsp;&emsp;&emsp;3.6.1.1 Description & Priority ....................................................................... 44   
&emsp;&emsp;&emsp;3.6.1.2 Stimulus/Response Sequences ....................................................................... 44   
&emsp;&emsp;&emsp;3.6.1.3 Functional Requirements ....................................................................... 45  
&emsp;&emsp;3.6.2 System Feature 2: Export Lists and Profiles ............................................................. 45  
&emsp;&emsp;&emsp;3.6.2.1 Description & Priority ....................................................................... 45   
&emsp;&emsp;&emsp;3.6.2.2 Stimulus/Response Sequences ....................................................................... 45   
&emsp;&emsp;&emsp;3.6.2.3 Functional Requirements ....................................................................... 46  
&emsp;3.7 System 7: Evidence and Data Integrity .................................................................. 46  
&emsp;&emsp;3.7.1 System Feature 1: Cite Sources for All Facts ........................................................... 49  
&emsp;&emsp;&emsp;3.7.1.1 Description & Priority ....................................................................... 49   
&emsp;&emsp;&emsp;3.7.1.2 Stimulus/Response Sequences ....................................................................... 49   
&emsp;&emsp;&emsp;3.7.1.3 Functional Requirements ....................................................................... 50  
&emsp;&emsp;3.7.2 System Feature 2: Report Missing Contacts and Triggers ......................................... 50  
&emsp;&emsp;&emsp;3.7.2.1 Description & Priority ....................................................................... 50   
&emsp;&emsp;&emsp;3.7.2.2 Stimulus/Response Sequences ....................................................................... 50   
&emsp;&emsp;&emsp;3.7.2.3 Functional Requirements ....................................................................... 51  
&emsp;&emsp;3.7.3 System Feature 3: Restrict Information Sources ....................................................... 52  
&emsp;&emsp;&emsp;3.7.3.1 Description & Priority ....................................................................... 52   
&emsp;&emsp;&emsp;3.7.3.2 Stimulus/Response Sequences ....................................................................... 52   
&emsp;&emsp;&emsp;3.7.3.3 Functional Requirements ....................................................................... 52   
**4. System Interactions** ............................................................................................ 54  
&emsp;4.1 System Interaction Overview .............................................................................. 54  
&emsp;4.2 Data Flow Between Systems ................................................................................ 54  
&emsp;4.3 External Information Sources .............................................................................. 54  
&emsp;4.4 User-System Interactions .................................................................................... 55  
**5. External Interface Requirements** ...................................................................... 56  
&emsp;5.1 User Interfaces ..................................................................................................... 56  
&emsp;5.2 Spreadsheet Input Interface ................................................................................. 56  
&emsp;5.3 Export Interfaces .................................................................................................. 56  
&emsp;5.4 Public Information Sources .................................................................................. 56  
**6. Other Nonfunctional Requirements** .................................................................. 58  
&emsp;6.1 Performance Requirements .................................................................................. 58  
&emsp;6.2 Data Accuracy and Reliability ............................................................................. 58  
&emsp;6.3 Security and Privacy Requirements .................................................................... 58  
&emsp;6.4 Usability Requirements ....................................................................................... 59  
&emsp;6.5 Maintainability and Scalability ............................................................................ 59  
&emsp;6.6 Verification and Testing Requirements ................................................................ 60  
**7. Open Technical Decisions** .................................................................. 60  
**Appendix A. Glossary and References** .................................................................. –  
**Appendix B. Requirement Traceability** .................................................................. –  
**Appendix C. Verification and Testing Strategy** ....................................................... –

<div style="page-break-after: always;"></div>

## 1. Introduction
### 1.1 Purpose
The purpose of this Software Requirements Specification (SRS) is to define the functional and nonfunctional requirements for FootInTheDoor. This document describes the system's intended functionality, user classes, external interactions, technical constraints, and expected behavior.
### 1.2 Document Conventions
The following conventions are used throughout this document:
1. **SYS (System ID):** Identifies one of the seven major systems/functional groupings.
2. **REQ (Requirement ID):** Identifies an individual functional requirement.
3. **Must:** Indicates a requirement that is absolutely essential for the implementation of the system.
4. **Should:** Indicates a requirement that is desirable but may not be essential for the initial implementation.
5. **Shall:** Used to express a mandatory system requirement.
6. **May:** Used to describe an optional behavior or feature.
7. **Sales Representative (Sales Rep):** Refers to the primary user responsible for reviewing prioritized companies and conducting business outreach.
8. **Marketing Analyst:** Refers to the user responsible for preparing and maintaining the input company data and capability categories.
9. **FREQ (Feature Requirement ID):** Identifies a numbered "shall" statement inside a system feature in Section 3. FREQ numbers follow the order of the features in Section 3, **not** the REQ numbers (for example, FREQ4.x belongs to the feature that implements REQ7). The Relation column of every FREQ names the REQ it supports, and Appendix B lists every REQ with its feature and FREQs.
10. **NFR (Nonfunctional Requirement ID):** Identifies a requirement in Section 6.
11. **Proposed, Draft, and TODO:** A statement marked *proposed* or *draft* is the team's working assumption and has not been confirmed. A TODO marks a missing detail. Section 7 lists the decisions behind them.
12. **Defined terms:** Words such as *buying trigger*, *fit*, *verified*, and *confirmed opportunity* have one meaning each, given in Appendix A.
13. **Test records:** Each test case or verification method lists the FREQ or NFR IDs it covers. Test results use the same IDs so the team can trace each outcome to its requirement (Section 6.6 and Appendix C).
### 1.3 Project Scope
FootInTheDoor is a web application designed to help NMSDC-certified businesses identify and prioritize potential sales opportunities. It uses company information provided by users and publicly available information to help sales representatives determine which companies may be worth approaching.

The application is intended to support the sales prospecting process by organizing company information, identifying potential business opportunities, and providing information that helps users prepare for outreach. FootInTheDoor is intended to assist sales representatives in making informed decisions, not replace their judgment or directly conduct sales outreach. The system will not guarantee that identified companies have an immediate purchasing need.

The initial project scope is limited to the functionality and information sources described in this document. It does not include access to private company databases or information that is not publicly available or provided through the input spreadsheet.
### 1.4 Intended Audience
This document serves as a reference for the development team, project stakeholders, and intended users throughout the design, implementation, and testing phases. It establishes a shared understanding of the project's scope and requirements and provides a basis for evaluating whether the completed application meets its intended objectives.

<div style="page-break-after: always;"></div>

## 2. Overall Description
### 2.1 Product Perspective
FootInTheDoor is a standalone web application that users will access through a web browser. It is intended to complement existing sales and marketing workflows by providing a centralized location for reviewing and prioritizing potential customers.

The application will use an input spreadsheet as its starting point and supplement that information with publicly available company information. Users will be able to review the results through the application's interface and export relevant information for use in their existing workflows.

The system will consist of a frontend, backend, and persistent data storage. Its internal organization is divided into seven interconnected systems, which are described in Section 2.4.  
### 2.2 Product Features
FootInTheDoor will provide the following main capabilities:

- Company Data Management: Import and maintain information about target companies.
- Company Research: Gather publicly available information about companies, their facilities, contacts, and business developments.
- Opportunity Prioritization: Evaluate and rank companies based on their fit with the user's organization's capabilities and potential buying opportunities.
- Sales Support: Provide company information and recommendations to help users prepare for outreach.
- Profiles and Export: Present relevant company information in individual profiles and allow users to export results.
- Information Reliability: Provide supporting sources and identify information that could not be found.
### 2.3 User Classes

> Two groups of people use the product. In the generalized product, each class repeats once per seller organization.

#### 2.3.1 Physical Actors

| Class | Who | Main goals | Main systems used | Technical level |
| --- | --- | --- | --- | --- |
| Sales Representative ("sales rep") | Primary user. Jared's sales teams at Sanbor, and equivalent teams at other NMSDC companies | Decide which companies to contact first, who to contact, and why now. Re-rank by capability. Export results for outreach | SYS4, SYS6 | Works in spreadsheets and email, assumed to not be a developer |
| Marketing Analyst *(We can probably get rid of this, it's looking like we only need one role)* | Prepares and maintains the data the tool runs on, such as Jared's marketing team, | Load the target company spreadsheet, fix flagged rows, keep capability categories current, check why companies ranked as they did | SYS1, SYS4 | Works in spreadsheets, assumed to not be a developer |

EMSDC (Curt) would like access as a user, but does not require a special user class or admin permissions

#### 2.3.2 System actors

The system actors are the seven systems defined in the next section, plus one external actor: **public information sources**, such as company websites, press releases, news, and job postings. The tool reads from these sources (as well as others that need to be decided on) but does not control them. Refer to 2.6 for more information about said external actor.

### 2.4 Systems IDs

| ID | System | What it does | Requirements | Main user |
| --- | --- | --- | --- | --- |
| SYS1 | Input & Configuration | Accepts the target company spreadsheet, checks it, and lets users manage fit/capability categories | REQ1–REQ3 | Marketing Analyst |
| SYS2 | Contacts & Roles | Identifies target roles by department and facility, finds named contacts when possible, and keeps the NMSDC entry-point contact separate | REQ7–REQ10 | Sales Rep, through profiles |
| SYS3 | Buying Triggers | Finds triggers with a date, source, and opportunity explanation, and scores each for recency and strength | REQ11, REQ12, REQ20, REQ21 | Sales Rep, through profiles |
| SYS4 | Scoring & Prioritization | Combines fit and trigger scores into the ranked list, supports filter/re-rank, and explains the ranking | REQ4–REQ6, REQ22 | Sales Rep, Marketing Analyst |
| SYS5 | Opportunity & Outreach | Classifies each company as a confirmed opportunity or potential need and recommends a next step | REQ13, REQ14 | Sales Rep, through profiles |
| SYS6 | Profiles & Export | Builds one profile per company and exports the list and profiles | REQ15, REQ16 | Sales Rep |
| SYS7 | Evidence & Data Integrity | Applies the sourcing rules to every fact, citations, "none found" statements, and allowed sources | REQ17–REQ19 | All |

### 2.5 Requirement IDs
>Every requirement has an ID (REQ1-REQ22) and belongs to exactly one of seven systems (SYS1-SYS7)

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

### 2.6 External System Actors
>FootInTheDoor interacts with external information sources to gather relevant information about target companies, their employees, facilities, capabilites, and potential business opportunities. These sources provide information to the system but are not controlled or maintained by FootInTheDoor.

| # | External Actor | Information Provided | Purpose |
| --- | --- | --- | --- |
| 1 | Company Websites | Company descriptions, locations, facilities, departments, and contact information | Identify company capabilities, facilities, and potential target roles|
| 2 | Press Releases | Announcements about expansions, contracts, partnerships, investments, and other company developments | Identify potential buying triggers |
| 3 | News & Business Publications | Company developments, acquisitions, new projects, and industry activity | Identify opportunities and relevant business events |
| 4 | Job Postings | Open positions, departments, hiring activity, and required capabilities | Identify potential business needs and buying triggers |
| 5 | Public Professional Profiles | Publicly available information about employees, job titles, and responsibilities | Identify potential contacts and target roles |

>The system does not control the availability, accuracy, or publication of information from these external sources.  Information gathered from them must follow the sourcing and data integrity requirements defined in SYS7.  
>Only information provided through the input spreadsheet or publicly available sources may be used, as specified in REQ19.

### 2.7 Interactions Between Systems

>**Data Flow diagram between systems here**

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

>SYS7 applies inside SYS1, SYS2, SYS3, SYS5, and SYS6 (REQ17 to REQ19).
### 2.8 Design Implementation Constraints
FootInTheDoor will be developed as a web application. Users will interact with the system through a web browser, while the frontend communicates with a backend responsible for processing requests and managing access to stored data.

The following constraints and technical considerations influence the design and implementation of the application.

#### 2.8.1 Application Architecture
- The frontend will provide the user interface through which users interact with the application.
- The backend will handle application logic, process requests, and manage access to stored information.
The frontend and backend will communicate through a web API.
- The application will require a database or equivalent persistent storage solution to maintain company information, contacts, buying triggers, scores, and supporting source references.

#### 2.8.2 Technology Stack
| Area | Technology | Purpose | Status |
| --- | --- | --- | --- |
| Frontend | React with TypeScript | Build the user interface, including the target list, company profiles, filters, and import/export interactions | Confirmed |
| Page structure and styling | HTML and CSS | Provide the structure, layout, and visual styling of the web application | Confirmed |
| Backend | .NET with C# | Implement server-side functionality and provide data to the frontend | Confirmed |
| Web API | ASP.NET Core | Framework for communication between the frontend and backend | Confirmed |
| API Documentation | Swagger UI | Formatted documentation of readable API response bodies for frontend development | Confirmed |
| Database | To be determined; PostgreSQL and SQLite are options for consideration | Store company records, contacts, buying triggers, scores, and source information | Undecided |
| Version control | Git and GitHub | Manage source code, track changes, and support team collaboration | Planned |
| Development environment | Visual Studio Code or another suitable editor | Allow team members to develop and maintain the application | Individual preference |
| Research and AI tools | To be determined | Support research or analysis if those capabilities are included in the approved scope | Undecided |
| Hosting and deployment | To be determined | Make the application available to its intended users | Undecided |

#### 2.8.3 Data and Information Restrictions
- The system may only use information provided through the input spreadsheet or publicly available information, as specified in REQ19.
- Factual information presented by the system must include supporting source references, as specified in REQ17.
- The system must distinguish between verified and unverified contact information, as specified in REQ9.
- The system must explicitly identify when contacts or buying triggers cannot be found, as specified in REQ18.
- Information from private or unauthorized sources must not be used.

#### 2.8.4 Input and Output Constraints
- The system must accept spreadsheet files containing target company information, as specified in REQ1.
- The system must validate uploaded information and report missing or malformed fields, as specified in REQ2.
- The system must allow users to export company lists and profiles to spreadsheet or document formats, as specified in REQ16.
- The specific supported file formats and export options will be determined during implementation.

#### 2.8.5 User Interface Contraints
- The application must be accessible through a web browser.
- The interface must accommodate users who primarily work with spreadsheets and email and are not necessarily familiar with software development.
- Users should be able to upload spreadsheets, review company rankings, examine company profiles, and export information without requiring programming knowledge.
- The interface should present company rankings, contact information, buying triggers, and supporting evidence in a digestible format.

#### 2.8.6 Existing Prototype Limitations
- The repository contains three stakeholder prototypes: a ranked prospect dashboard, a company profile workspace, and a buying-signal inbox.  
- These prototypes were developed using HTML, CSS, and JavaScript and demonstrate possible user workflows and interface layouts.  
- The prototypes use placeholder data and do not currently provide a persistent database or backend. They will serve as references for the final React and TypeScript frontend rather than as the completed implementation of the application.  
- The final interface and functionality will be informed by team and stakeholder feedback.

### 2.9 Assumptions and Dependencies 
>The development and operation of FootInTheDoor rely on several assumptions regarding user input, external information, and the availability of supporting resources. These assumptions and dependencies establish the conditions under which the system is expected to operate.

#### 2.9.1 Assumptions
1. Input Data Availability: The Marketing Analyst or another authorized user will provide a spreadsheet containing the initial list of target companies and their associated information.
2. Input Data Accuracy: The information provided in the input spreadsheet is assumed to be reasonably accurate and to identify the intended target companies.
3. Company Information: The input spreadsheet is expected to contain relevant information such as capability fit, NMSDC contacts, industry or sector, OEM/manufacturer type, and available facilities.
4. Public Information Availability: Relevant information about target companies, including their facilities, employees, business activities, and potential buying triggers, is assumed to be available through public sources. However, the amount of available information may vary between companies.
5. User Knowledge: Sales representatives are assumed to understand their organization's capabilities and be able to evaluate the relevance of identified business opportunities.
6. User Technical Experience: Users are assumed to have basic computer skills and familiarity with tools such as spreadsheets and email. Programming or software development knowledge is not expected.
7. Opportunity Evaluation: A buying trigger may indicate a potential business need, but it does not guarantee that a company intends to purchase a product or service.
8. Company Identification: Company names and identifying information supplied through the spreadsheet are assumed to be sufficient for the system to distinguish between intended target companies.  

#### 2.9.2 Dependencies
1. Input Spreadsheet: SYS1 depends on the availability of a properly formatted target company spreadsheet to initialize the company's records and capability information.
2. External Information Sources: SYS2 and SYS3 depend on publicly available information to identify target roles, named contacts, company developments, and buying triggers.
3. Internet Access: The application depends on an active internet connection to allow users to access the web application and retrieve information from external public sources.
4. External Source Availability: The system depends on external websites and publications remaining accessible. Changes to website structure, removed content, or unavailable pages may affect the system's ability to retrieve information.
5. User-Maintained Information: The accuracy and relevance of capability categories and initial company information depend on the information supplied and maintained by the user organization.
6. Database Availability: The application depends on a functioning database or persistent storage solution to maintain company records, contacts, buying triggers, scores, and supporting source references.
7. Backend and API Availability: The frontend depends on the backend and its API to process requests, retrieve information, and provide the application's functionality.

<div style="page-break-after: always;"></div>

## 3. System Features and Requirements
### 3.1 System 1: Input & Configuration
#### System Overview

SYS1 is the entry points for the company data. It accepts the target company spreadsheet (3.1.1), checks each row of said spreadsheet and reports problems with the inputs (3.1.2), and lets users add or edit the fit/capability categories (3.1.3). Data rows that pass validation become the company records to be used by the other systems.
#### Data Flows
| Direction | What Passes | Requirements |
| --- | --- | --- |
| Marketing Analyst -> SYS1 | Target Company spreadsheet and category changes | REQ1, REQ3 |
| SYS1 -> Marketing Analyst | Validation report and confirmation of any category changes | REQ2, REQ3 |
| SYS1 -> SYS2 | Validated company rows: facilities, NMSDC contact, capability fit | REQ1, REQ8, REQ10 |
| SYS1 -> SYS3 | Validated company rows: facilities, NMSDC contact, capability fit | REQ1, REQ3, REQ8, REQ12 |
| SYS1 -> SYS4 | Fit by capability for each company | REQ3, REQ4, REQ5 |
>SYS7 applies to data from the spreadsheet: facilities keep the source listed in the input (REQ17), missing values are reported as missing (REQ18), and the spreadsheet is an allowed source (REQ19). 
#### Objects used by SYS1
| Object | Attributes | Notes |
| --- | --- | --- |
| Import | File name, upload data, uploaded by, status, row counts (accepted, accepted with warnings, rejected) | One record for each uploaded file |
| Company Record | Company name, industry/sector, OEM/manufacturer type, NMSDC contact (optional), facilities (optional), fit scores | Created only from rows that pass validation |
| Capability Category | Name, description (optional), date last changed | This would be something like Cable Assembly, Box Build, Plastic Injection, etc. |
| Fit Score | Company, capability category, value | blank score would indicated 'not scored', which is different from a score of 0 |
| Facility | Name, location, what is manufactured there, cited source | Same object used by SYS2 (optional for each company) |
| Validation issue | Row #, company name (if the company name was valid/readable), field, problem, severity (either error or warning), and suggested fix | Listed in the validation report |
#### Input Fields and Validation Rules (Draft)
The column names, formats, and fit scale below are proposed from Sanbor's current sheet.
| Field | Required? | Valid Value Description | To do if missing or malformed |
| --- | --- | --- | --- |
| Company Name | Yes | Non-blank text, must be unique within the file | Error |
| Fit by Capability | At least 1 valid score per row | A whole number (0-3) | Warning for an individual score (treated as 'not scored'). Error if the row has no valid score |
| Industry/Sector | Expected | Non-blank text | Warning |
| OEM/Manufacturer | Expected | Non-blank text | Warning |
| NMSDC Contact | No | Name, title, and email as given (three columns in Sanbor's sheet). Any part may be blank | Warning |
| Facilities & Sources | No | One facility per cell: name, address, what is made there, and a source (see Spreadsheet Format) | Warning; any facility that is unreadable, incomplete, or has no source is not used |
>**Error** rejects the row. **Warning** accepts the row but notifies about any missing or invalid data. Each row is judged separately: a row with no errors, even if it has warnings, passes SYS1 validation.

#### **3.1.1 System Feature 1: Accept Target Company Spreadsheet**
#### 3.1.1.1 Description & Priority
The system accepts a spreadsheet of target company data, including fit by capability, NMSDC contact, industry/sector, OEM/manufacturer type, and a list of facilities/sources (REQ1).  

**Priority: Must.** 

Supported formats: .xlsx and .csv. The full format is in "Spreadsheet Format" in Section 3.1. 
#### 3.1.1.2 Stimulus/Response Sequences
**Stimulus**  
The Marketing Analyst chooses to upload a target company spreadsheet.

**Preconditions**   
- The web application and its storage are available.   
- The analyst has a spreadsheet of target companies.  

**Steps**   
1. The analyst selects a file and uploads it to the system. 
2. The system checks that the file type is supported and that the file can be read. 
3. The system identifies the columns and matches them to the expected fields and capability categories. 
4. The system reads each non-blank data row. 
5. The system passes the rows to validation (3.1.2)

**Postconditions**   
- The file's rows have been read and passed to 3.1.2.
- No company data has been saved or changed
- The uploaded file is not changed.  

**Abnormal Paths**. 
- *Unsupported file type:* the system rejects the file and displays the supported types. 
- *File cannot be read (corrupt or password protected):* the system rejects the file and says why, if known. 
- *File has no data rows:* the system rejects the file and says that no companies were found. 
- *Company name column or all capability columns are missing:* the system rejects the file and names what is missing. 
- *Unrecognized column:* the system lists it as not imported. If it is a new capability, the analyst can add the category (3.1.3) and upload the file again. 
- *Analyst cancels:* existing data stays unchanged, and aborts
- *Save fails:* the system reports the failure and leaves existing data unchanged. 
#### 3.1.1.3 Functional Requirements
| ID | Requirement | Requirement Relation |
| --- | --- | --- |
| FREQ1.1 | The system shall allow a user to upload a spreadsheet of target companies in a valid format | Specializes REQ1 |
| FREQ1.2 | The system shall read company name, fit by capability, NMSDC contact, industry/sector, manufacturer type, and facilities with their sources | Specializes REQ1 |
| FREQ1.3 | The system shall reject a file it cannot process and state the reason | Connects REQ2 |
| FREQ1.4 | The system shall pass the rows of an accepted file to validation | Connects REQ2 |
#### **3.1.2 System Feature 2: Validate Input Data**
#### 3.1.2.1 Description & Priority
The system verifies input and reports rows with missing or malformed fields (REQ2). Validation checks that data is present and usable. It does not check that the data is factually correct.

**Priority: Must.** 

#### 3.1.2.2 Stimulus/Response Sequences

**Stimulus**  
SYS1 has read the rows of an uploaded spreadsheed (3.1.1).   

**Preconditions**
- The file is a supported type that can be read. 
- The required columns are present.  

**Steps**  
1. The system checks each field in each row against the validation rules.
2. The system checks for company names that appear more than once, ignoring capitalization and extra spaces.
3. For each problem, it records a validation issue with the row number, company name, field, problem, severity, and suggested fix.
4. It marks each row as accepted, accepted with warnings, or rejected.
5. It shows the number of rows in each group and lists the issues.
6. The system shows a summary of the companies that would be added or updated.
7. The analyst confirms the import, or cancels to fix the spreadsheet and upload it again.
8. On confirmation, the system saves the accepted rows and makes them available to SYS2, SYS3, and SYS4.  

**Postconditions**
- Every data row has a validation result.
- Every Error and Warning appears in the validation report with the stated relevant information.
- If the import is confirmed, accepted rows are saved as company records linked to the import.  
- Rejected rows are not saved or passed to other systems.  

**Abnomal Paths**
- No problems found: the report says that all rows passed.
- Every row is rejected: the report is shown and the import cannot be confirmed.
- Duplicate company names: all matching rows are rejected, so the system does not choose which one is correct.
- Fit score is blank or invalid: it is treated as "not scored" and is never changed to 0.
- Facility data cannot be read: the system reports a Warning. The affected facility is not passed to SYS2 or SYS3. If no facility is usable, the company is treated as having no facility data.
- No facility data: the row is accepted with a Warning.
- Company already exists : the summary marks it as an update. If confirmed, the new row replaces that company's spreadsheet data. Companies absent from the new file are kept.
- Analyst cancels: existing data stays unchanged.
- Save fails: the system reports the failure and leaves existing data unchanged.  
#### 3.1.2.3 Functional Requirements 
| ID | Requirement | Requirement Relation |
| --- | --- | --- |
| FREQ2.1 | The system shall check each data row for missing or malformed fields | Specializes REQ2 |
| FREQ2.2 | The system shall report the row, field, problem, and severity (error/warning) of each validation issue | Specializes REQ2 |
| FREQ2.3 | The system shall reject rows with Errors and allow rows that have only Warnings | Connects REQ1 |
| FREQ2.4 | The system shall allow valid rows to be imported when other rows are rejected | Connects REQ1 |
| FREQ2.5 | The system shall not guess or automatically fill in missing or malformed values | Connects REQ19 |
| FREQ2.6 | The system shall identify missing values as missing | Includes REQ18 |
| FREQ2.7 | The system shall show and import summary and require confirmation before saving the data | Connects REQ1 |
| FREQ2.8 | The system shall store accepted company data and record which import it came from | Connects REQ17|
| FREQ2.9 | The system shall make accepted company data available to the systems that use it | Connects REQ4, REQ8, REQ10 |

#### **3.1.3 System Feature 3: Manage Fit/Capability Categories**
#### 3.1.3.1 Description & Priority
Fit/capability categories can be added or edited by the user (REQ3). These categories describe the seller's capabilities. They are used to read fit scores, filter and re-rank companies, choose target roles, and explain buying triggers.  

**Priority: Should.**
#### 3.1.3.2 Stimulus/Response Sequences
**Stimulus**  
The Marketing Analyst chooses to add or edit a capability category. 

**Preconditions**
- The web application and its storage are available.  

**Steps**
1. The system shows the current categories.
2. The analyst adds a category or selects one to edit.
3. The analyst enters or changes the name and optional description.
4. The system checks that the name is not blank and is not used by another category.
5. The system saves the change.
6. The system makes the updated list available to SYS2, SYS3, and SYS4. 

**Postconditions**
- The updated category appears wherever categories are listed.
- Renaming a category keeps its existing fit scores.
- A new category is "not scored" for existing companies until scores are imported 

**Abnormal paths**
- *Name is blank or already used:* the change is not saved and the system says why.
- *New category has no fit scores:* the system says that fit data is needed. The analyst can add a column to the spreadsheet and upload it again.
- *New category has no role catalogue or trigger type mapping:* the system says that no category-specific rules exist yet. General rules, such as including procurement for a fit score above 0, still apply.
- *Spreadsheet column still uses an old category name:* it is reported as an unrecognized column. If other capability columns are present, the summary warns that this category's scores will be missing from the rows being imported.
- *Save fails:* the previous category list stays unchanged.

#### 3.1.3.3 Functional Requirements
| ID | Requirement | Relation |
| --- | --- | --- | 
| FREQ3.1 | The system shall allow a user to view, add, and edit capability categories | Specializes REQ3 |
| FREQ3.2 | The system shall require each category name to be non-blank and unique, ignoring capitalization and extra spaces | Extends REQ3 |
| FREQ3.3 | The system shall keep a category's fit scores when it is renamed | Connects REQ1 |
| FREQ3.4 | The system shall distinguish a category that is "not scored" from a fit score of 0 | Connects REQ18 |
| FREQ3.5 | The system shall make the current category list and fit scores available to SYS2, SYS3, and SYS4 | Connects REQ4, REQ5, REQ7, REQ12 |

### 3.2 System 2: Contacts & Roles
#### System Overview
 
SYS2 turns a target company into a short list of people to approach. It works in two steps: first it decides **which roles** to approach (3.2.1, 3.2.2), then it looks for **named people** in those roles (3.2.3). It also carries the NMSDC corporate contact from the input sheet but is kept separate from anyone SYS2 finds (3.2.4).
#### Data flows
| Direction | What Passes | Requirements |
| --- | --- | --- |
| Public information sources → SYS2 | Public information about roles, people, and company news | REQ19 |
| SYS1 → SYS2 | Validated company rows: facilities, NMSDC contact, capability fit | REQ1, REQ8, REQ10 |
| SYS2 → SYS5 | Target roles and contacts, used to classify the company and recommend a next step | REQ13, REQ14 |
| SYS2 → SYS6 | Target roles, contacts, and their sources, shown in the company profile | REQ7, REQ8, REQ9, REQ15 |
 
SYS7 applies to everything SYS2 shows: each role, contact, and facility cites a source (REQ17), and an empty result says so (REQ18).
 
#### Objects used by SYS2
 
| Object | Attributes | Notes |
| --- | --- | --- |
| Target role | Role title, department, capability it serves, facility (optional), reason it was chosen, source | A job title/function, as opposed to an individual contact |
| Contact | Full name, job title, linked target role, business contact details (as published), source, date found, verification status | A named person in a target role |
| NMSDC entry-point contact | Name and details as given in the input sheet | Comes from the input while target role and contacts come from research. Never counted as a found contact |
| Facility | Name, location, what is made there, source | Read from the input sheet. In the current sheet only 29 of 83 companies have facility data |
 
#### Proposed role catalogue (draft)
 
SYS2 needs a fixed list of departments to choose from. TODO: get feedback from Sanbor on a finalised version of this. This is an example of what that would look like. As of 12/12/26 we still need this.
 
| Department | Typical titles | Chosen when |
| --- | --- | --- |
| Procurement / sourcing | Sourcing manager, commodity buyer, supply chain manager | Always. This is the buyer |
| Engineering (design) | Electrical engineer, product design engineer | Fit is 2 or 3 for PCB Assembly, Wire Harness, Cable Assembly, or Box Build |
| Manufacturing / operations | Plant manager, manufacturing engineer, operations director | A facility is known, or fit is 2 or 3 for Plastic Injection or Box Build |
| Quality / program management | Supplier quality engineer, program manager | Fit is 3 for any capability, or a trigger names a new program |
| Supplier diversity | Supplier diversity manager | Covered by the NMSDC entry-point contact, not by SYS2 |

A department is only suggested for a capability when the company's fit score for it is above 0, so a role is never proposed for a capability the company does not use.

#### **3.2.1 System Feature 1: Identify Target Roles** 

#### 3.2.1.1 Description and Priority
 
For each company, the system identifies specific target roles to approach (REQ7). A role is a job function at the company, for example, supplier quality engineer. 

**Priority: Must.**  

#### 3.2.1.2 Stimulus/Response Sequences
**Stimulus**  
A research run (3.3.5) includes a company passed from SYS1 (flow 3).
 
**Preconditions**
- The company passed SYS1 validation (REQ2).
- At least one capability fit score for the company is above 0.

**Steps**
1. The system lists the company's capabilities with a fit score above 0.
2. For each, it picks departments from the role catalogue and suggests titles within each department.
3. It searches public sources for evidence that those roles exist at the company.
4. It records each target role with its department, the capability it serves, the reason it was chosen, and its source.
5. It sends the roles on to SYS5 and SYS6.

**Postconditions**
- The company has at least one target role, or a statement that none was found (REQ18).
- Every role has a source or a stated catalogue rule behind it (REQ17).

**Abnormal paths** 
- *Fit is 0 for every capability:* the system proposes no roles and says why.
- *Public sources give no evidence of a role:* the role is still listed from the catalogue and marked "suggested, not found at this company".
- *Public sources are unreachable:* the system lists catalogue roles only and says that no search was completed.

#### 3.2.1.3 Functional Requirements
 
| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ4.1 | The system shall choose target roles from the role catalogue using the company's capability fit scores | Connects REQ1 |
| FREQ4.2 | Each target role shall show its department, the capability it serves, and why it was chosen | Includes REQ17 |
| FREQ4.3 | The system shall state when no target role can be identified | Includes REQ18 |
| FREQ4.4 | The system shall list target roles in the company profile | Connects REQ15 |

#### **3.2.2 System Feature 2: Associate Roles with Departments and Facilities** 

#### 3.2.2.1 Description and Priority
 
When facility data is available, target roles are tied to a specific department and location/facility (REQ8). This is the more specific form of 3.2.1: instead of "a sourcing manager at the company", the output is "a sourcing manager at the plant in this city".  

**Priority: Must.**
 
#### 3.2.2.2 Stimulus/Response Sequences
 
**Stimulus**  
Feature 3.2.1 produces roles for a company whose input row lists facilities.
 
**Preconditions**
- The input row has facility data inluding name, location, and what is made there, with a source.
- Feature 3.2.1 has produced at least one role for the company.

**Steps**
1. The system reads each facility from the input row.
2. It matches each facility's description to the company's capabilities.
3. For each match, it attaches the roles from 3.2.1 to that facility. A manufacturing or operations role is always added for a facility.
4. It records the facility name, location, and source with each role.

**Postconditions**
- Each role is shown either at a named facility or at company level.
- The profile says whether facility data was available.

**Abnormal paths**
- *No facility data in the input:* roles stay at company level and the profile says "no facility data provided".
- *A facility cannot be read or has no source:* SYS1 reports it as a validation issue (REQ2) and SYS2 does not use it. If no facility is usable, the company is treated as having no facility data.
- *Facility matches no capability:* the facility is listed without roles, with a note.

#### 3.2.2.3 Functional Requirements
| ID | Requirement | Requirement Relation |
| --- | --- | --- |
| FREQ5.1 | When a company has facility data, the system shall tie each target role to a department, and to each facility that matches it. Roles with no matching facility stay at company level | Specializes REQ8 |
| FREQ5.2 | The system shall use only facilities listed in the input, and shall cite the source given there | Includes REQ17; Connects REQ19 |
| FREQ5.3 | When no facility data exists, the system shall show roles at company level and say so | Includes REQ18 |
| FREQ5.4 | The system shall show the facility's name and location next to each facility-level role | Connects REQ15 |

#### **3.2.3 System Feature 3: Identify and Verify Named Contacts** 

#### 3.2.3.1 Description and Priority
 
If a named contact is found, the system shows contact information and its source, marked as either verified or unverified (REQ9). Contact details are only those that are publicly published. The system **never** guesses an email address or phone number (REQ19).  

**Priority: Should** 
#### 3.2.3.2 Stimulus/Response Sequences
 
**Stimulus**  
SYS2 has target roles for a company (3.2.1) and searches public sources for people in them.
 
**Preconditions**
 - The company has at least one target role.
- Public sources can be reached.

**Steps**
1. For each target role, the system searches public sources for a person who holds it at the company.
2. For each person found, it records full name, job title, the role it matches, any published business contact details, the source, and the date it was found.
3. It sets the verification status using the verification rule (proposed below).
4. It sends the contacts to SYS5 and SYS6.

**Postconditions**
- Each contact shows information, a source, and a status of Verified or Unverified.
- Roles with no contact found say so (REQ18).

**Abnormal paths**
- *No named contact found for a role:* the role stays in the profile with "no named contact found".
- *Sources disagree* (different people for the same role): both are listed as Unverified, each with its source.
- *Source gives a name but no contact details:* the contact is shown with name, title, and source only.
- *Source may be out of date* (it is older than one month, the date condition in the verification rule): the contact is Unverified and any source date is shown.

**Verification rule**

| Status | Rule |
| --- | --- |
| Verified | A source names the person, title, and company; **and** it is either the company's own website or official release, or is matched by a second independent source; **and** the supporting information is dated within the last month, or is on a company web page that was live when retrieved and shows no older date; **and** no source found conflicts with it |
| Unverified | Any contact that does not meet every Verified condition |

"Verified" means the sources support that the person holds the role. It does not guarantee that an email address or phone number works. Copies of the same announcement do not count as independent sources.
 
#### 3.2.3.3 Functional Requirements
 
| ID | Requirement | Requirement Relation |
| --- | --- | --- |
| FREQ6.1 | When a named contact is found, the system shall show their name, title, and published contact details | Extends REQ7 |
| FREQ6.2 | Each contact shall show its source and the date it was found | Includes REQ17 |
| FREQ6.3 | Each contact shall be marked Verified or Unverified under the verification rule | Connects REQ13 |
| FREQ6.4 | The system shall state when no named contact is found for a role | Includes REQ18 |
| FREQ6.5 | The system shall use only publicly available information for contacts | Includes REQ19 |

#### **3.2.4 System Feature 4: Distinguish NMSDC Entry-Point Contacts**

#### 3.2.4.1 Description and Priority
 
The NMSDC corporate contact is shown only as an entry point and kept visibly distinct from any new contacts identified (REQ10). **Priority: Should.** This person is the corporate supplier-diversity contact from the NMSDC member list.
 
#### 3.2.4.2 Stimulus/Response Sequences
 
**Stimulus:** A company profile is built for a company whose input row has an NMSDC contact.
 
**Preconditions**
- The input row was validated by SYS1.

**Steps**
1. The system reads the NMSDC contact from the input row (flow 3).
2. It shows the contact in its own block, labelled "NMSDC entry point", apart from the found contacts and target roles.
3. It shows the contact exactly as given in the input and names the input spreadsheet as the source.

**Postconditions**
- The profile has a labelled entry-point block.
- The entry-point contact never appears in the list of found contacts and is not counted toward 3.2.3 or toward the opportunity classification.

**Abnormal paths**
- *No NMSDC contact in the input row:* the block reads "No NMSDC contact provided".
- *The same person is also found by research:* the person appears in both places, each labelled by where it came from.

#### 3.2.4.3 Functional Requirements
 
| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ7.1 | The system shall show the NMSDC contact in a separate, labelled block | Connects REQ15 |
| FREQ7.2 | The system shall not mix the NMSDC contact with contacts found by research | Connects REQ9 |
| FREQ7.3 | The system shall cite the input spreadsheet as the source of the NMSDC contact | Includes REQ17 |
| FREQ7.4 | When the input has no NMSDC contact, the system shall say so | Includes REQ18 |

### 3.3 System 3: Buying Triggers

#### System Overview
 
SYS3 looks for **buying triggers**: dated, sourced events from the last 30 days that suggest a company may need something the seller offers. For each trigger it records the date and source, explains how it could become an opportunity for a capability, scores it for recency and strength, and keeps the evidence behind it. SYS3 only produces the two scores, how they combine with fit to rank companies belongs to SYS4 (REQ22).
 
#### Data flows
 
| Direction | What passes | Requirements |
| --- | --- | --- |
| Public information sources → SYS3 | Public information about company news, postings, and announcements | REQ19 |
| SYS1 → SYS3 | Validated company rows: facilities, capability fit | REQ1, REQ8 |
| SYS3 → SYS4 | Trigger recency and strength scores | REQ20, REQ22 |
| SYS3 → SYS5 | Triggers with evidence, used to classify the company and recommend a next step | REQ13, REQ14 |
| SYS3 → SYS6 | Triggers with a soruce shown in the company profile | REQ11, REQ15 |
 
SYS7 applies to every trigger since each requires a source (REQ17), and a company with no trigger says so (REQ18).
 
#### Objects used by SYS3
 
| Object | Attributes | Notes |
| --- | --- | --- |
| Buying trigger | Company, facility (optional), trigger type, short description, event date, capability it relates to, opportunity explanation, response deadline (supplier calls, if published), recency score, strength score, strength reason | One company can have many triggers. A trigger belongs to one company, and to one facility if the source names one |
| Evidence | Source link or document, publisher, publication date, date retrieved, excerpt or summary of what the source says | A trigger has one or more pieces of evidence. The saved excerpt stays even if the link later stops working |

#### Trigger types
| Type | Example | Capability it usually points to | Default strength |
| --- | --- | --- | --- |
| Supplier call or RFP | A posted request for suppliers of cable assemblies | Named in the request | 3 |
| New facility or expansion | A new plant, a line added at an existing plant | Box Build, PCB Assembly, Wire Harness | 3 |
| New product or program | A product launch, a contract or program award | Depends on the product | 2 |
| Hiring | Postings for sourcing, supply chain, or manufacturing engineers | The department hiring | 2 |
| Supply chain change | A supplier exit, reshoring, or a shortage the company mentions | Depends on the part | 2 |
| Corporate change | Merger, acquisition, funding round, new operations or procurement lead | None specific | 1 |
| Supplier diversity commitment | A published diversity spend target or program | None specific | 1 |
 
The default strength can be raised or lowered by one level when the source's wording is clearer or vaguer than usual.
 
#### Recency scale
 
Measured from the event date to the date the system ran. Only events from the last 30 days count as buying triggers (the **freshness window**, configurable under NFR24). Scores are recomputed on every run, because a trigger gets older, and a trigger older than the window expires.
 
| Age of event | Score |
| --- | --- |
| 7 days or less | 3 |
| 8 to 14 days | 2 |
| 15 to 30 days | 1 |
| Over 30 days (expired) | 0, not used for scoring |
| Date not found | 0, flagged, not used for scoring |
 
#### Strength scale
 
How directly the trigger points to demand for a specific capability.
 
| Score | Meaning |
| --- | --- |
| 3 | States a need or a supplier search, or a funded project that clearly requires the capability |
| 2 | Implies demand for the capability, but the company does not say so |
| 1 | General growth or change; no link to a specific capability |
 
A supplier call or RFP that names a capability the seller offers is the minimum evidence for a **confirmed opportunity** (REQ13). The call must also still be open. If no deadline is published, it must be dated within the last 30 days (the freshness window). Every other trigger, including a strength 3 expansion, supports a **potential need**.

#### **3.3.1 System Feature 1: Identify Buying Triggers**

#### 3.3.1.1 Description and Priority
 
The system identifies specific buying triggers for a company or facility, and provides a date and source (REQ11).  

**Priority: Must.**
 
#### 3.3.1.2 Stimulus/Response Sequences
 
**Stimulus:** A research run (3.3.5) includes a company passed from SYS1 (flow 3).
 
**Preconditions**
- The company passed SYS1 validation (REQ2).
- Public sources can be reached.

**Steps**
1. The system searches public sources for each trigger type, using the company name and, where known, each facility's name and location.
2. For each item found, it extracts the event date and the source.
3. It assigns the trigger type from the catalogue and attaches the trigger to a facility if the source names one.
4. It merges items that describe the same event into one trigger with several sources.
5. It sends the triggers on to SYS4, SYS5, and SYS6.

**Postconditions**
- The company has a list of triggers, each with an event date and a source, or a statement that none was found (REQ18).

**Abnormal paths**
- *No trigger found:* the company is marked "No signal found" and SYS3 says nothing was found. Its trigger scores are empty instead of zero.
- *Event date cannot be found:* the trigger cannot be shown to be within the freshness window. It is shown as "date unverified" with a flag for review, gets a recency score of 0, and is not used for scoring or for a confirmed opportunity.
- *Event is older than the freshness window (30 days):* the trigger is not recorded for the company.
- *Public sources unreachable:* the system says the search was not completed, so that "nothing found" is not confused with "nothing searched".
- *Source is a "rumor" or has no named publisher:* the item is not used.

#### 3.3.1.3 Functional Requirements
 
| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ8.1 | The system shall search public sources for triggers for each company, and for each facility where one is listed | Connects REQ8 |
| FREQ8.2 | Each trigger shall show its event date and its source | Includes REQ17 |
| FREQ8.3 | A trigger that names a facility shall be shown against that facility | Connects REQ8 |
| FREQ8.4 | The system shall state when no trigger is found, and when the search could not be completed | Includes REQ18 |
| FREQ8.5 | The system shall use only public sources | Includes REQ19 |
| FREQ8.6 | The system shall only record a buying trigger whose event date is within the last 30 days of the research date | Connects REQ11 |

#### **3.3.2 System Feature 2: Explain Trigger Opportunities** 

#### 3.3.2.1 Description and Priority
 
Each trigger includes a short explanation of how it could become an opportunity for a specific capability (REQ12).  

**Priority: Should.**
 
#### 3.3.2.2 Stimulus/Response Sequences
 
**Stimulus**  
SYS3 has recorded a trigger during 3.3.1.
 
**Preconditions**
- The trigger has a type and a source. Its date may be unknown.
- The seller's capability list is available (from SYS1).

**Steps** 
1. The system picks the seller capability the trigger most plausibly relates to, using the trigger type and the company's fit scores.
2. It writes one or two sentences in the pattern: *event, the need it implies, the capability that would serve it*. For example: "A new plant was announced in March; new lines need cable assemblies; relevant to Cable Assembly."
3. It records the capability and the explanation with the trigger.

**Postconditions**
- Each trigger shows a named capability and a short explanation.

**Abnormal paths**
- *No capability fits the trigger*: the trigger is labelled "general signal, no specific capability", and its strength cannot be above 1.
- *More than one capability could fit:* the system names the strongest match first and notes the others.
- *Company's fit for that capability is 0:* the system does not link the trigger to it.

#### 3.3.2.3 Functional Requirements
 
| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ9.1 | Each trigger shall be linked to the seller capability it most plausibly relates to | Extends REQ11 |
| FREQ9.2 | Each trigger shall show a one or two sentence explanation of how it could become an opportunity for that capability | Extends REQ11 |
| FREQ9.3 | The system shall not link a trigger to a capability for which the company's fit is 0 | Connects REQ1 |
| FREQ9.4 | The explanation shall be shown on the company profile and used for the recommended next step | Connects REQ14, REQ15 |

#### **3.3.3 System Feature 3: Score Trigger Recency and Strength**

#### 3.3.3.1 Description and Priority
 
Buying triggers are given a recency and strength score (REQ20). The scales are in the Trigger Types and Scales section above. SYS3 produces the two scores per trigger and SYS4 decides how they affect ranking (REQ22).

**Priority: Must**
 
#### 3.3.3.2 Stimulus/Response Sequences
 
**Stimulus**  
A trigger has been recorded with its date, type, capability, and source (3.3.1, 3.3.2), or a new run starts and existing triggers age.
 
**Preconditions**
- The trigger has a type and a source.
- The run date is known

**Steps**
1. The system computes the trigger's age in days (run date minus event date) and looks up the recency score on the recency scale.
2. It starts from the default strength for the trigger type, then moves it up or down one level if the source's wording is clearer or vaguer than usual.
3. It stores the strength score with a one-line reason (for example, "posted request for suppliers: 3").
4. It sends both scores to SYS4 (flow 5) and shows them on the profile.

**Postconditions**
- Every trigger has a recency score from 0 to 3 and a strength score from 1 to 3, with the reason for the strength shown.
- The same trigger on the same run date always gets the same scores.

**Abnormal paths**
- *Event date unknown:* recency is 0 and the trigger is flagged.
- *Trigger passes 30 days old between runs:* the trigger is marked "expired" and no longer counts toward scoring or a confirmed opportunity. It stays visible on the profile with its date.
- *Trigger type does not fit the catalogue:* strength is 1 and the trigger is flagged for a person to review.
- *Event date is in the future* (for example, a planned opening): the age counts as 0 days, so recency is 3, and the profile notes the date as upcoming.
- *The run is repeated later:* recency is recalculated and strength is unchanged unless the trigger or its source changed.

#### 3.3.3.3 Functional Requirements
| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ10.1 | The system shall give each trigger a recency score based on the age of the event | Extends REQ11 |
| FREQ10.2 | The system shall give each trigger a strength score and show the reason for it | Connects REQ6 |
| FREQ10.3 | The system shall recalculate recency scores each time it runs | Connects REQ22 |
| FREQ10.4 | The system shall send both scores to SYS4 | Connects REQ22 |
| FREQ10.5 | The scales used shall be stated in the specification and visible to the user | Connects REQ6 |
| FREQ10.6 | A trigger older than the freshness window or without a known event date shall not contribute to a trigger score or a confirmed opportunity | Connects REQ22, REQ13 |

#### **3.3.4 System Feature 4: Provide Trigger Evidence** 

#### 3.3.4.1 Description and Priority
The system provides the source and evidence of each buying trigger (REQ21). REQ11 already requires a date and source, and REQ17 requires every fact to cite a source. To avoid repeating them, this feature defines **evidence** as what a reader needs to check the trigger without searching again, the source link, publisher, publication date, date retrieved, and an excerpt or summary of what the source says.  

**Priority: Must.**
 
#### 3.3.4.2 Stimulus/Response Sequences
 
**Stimulus** 
A trigger is recorded under 3.3.1, or a sales rep opens a trigger on a company profile.
 
**Preconditions**
- The trigger has at least one source.

**Steps**
1. When a trigger is recorded, the system saves its evidence with a link or document name, publisher, publication date, retrieval date, and an excerpt or short summary.
2. When the trigger is shown, the system shows the evidence with it.
3. If several sources report the same event, the system keeps each as separate evidence under the one trigger.

**Postconditions**
- Every trigger shown has at least one piece of evidence a reader can check.
- The saved excerpt remains available even if the link stops working.

**Abnormal paths**
- *Source link no longer works:* the system shows the saved excerpt and the retrieval date, and marks the link as unavailable.
- *Source is a public document with no stable link* (for example, a PDF): the system shows the publisher, document name, and page or section.
- *Excerpt cannot be saved* (for example, the page is behind a login): the trigger is not used because a reader could not check it.

#### 3.3.4.3 Functional Requirements
 
| ID | Requirement | Requirement Relation |
| --- | --- | --- |
| FREQ11.1 | Each trigger shall have at least one piece of evidence, being a source link or document, publisher, publication date, retrieval date, and excerpt or summary | Specializes REQ17 |
| FREQ11.2 | The system shall store the excerpt at the time of retrieval | Connects REQ19 |
| FREQ11.3 | The system shall show each trigger's evidence on the company profile | Connects REQ15 |
| FREQ11.4 | The system shall pass triggers and their evidence to SYS5 for classification | Connects REQ13 |

#### **3.3.5 System Feature 5: Run and Refresh Research **

#### 3.3.5.1 Description and Priority

A research run is one pass of SYS2 and SYS3 over one or more companies. It covers target roles, named contacts, and buying triggers. This feature supports REQ7, REQ9, and REQ11.

**Priority: Must for the initial run; Should for user-requested refresh.**

#### 3.3.5.2 Stimulus/Response Sequences

**Stimulus**  
An import is confirmed, a scheduled refresh is due, or a Marketing Analyst or Sales Rep requests a refresh. Research refreshes at least daily, so that triggers stay within the 30-day freshness window. Opening a profile shows saved results and does not start a run.

**Preconditions**
- The selected companies have been imported.

**Steps**
1. The system selects the new or changed companies from the import, or the companies the user chose to refresh.
2. It shows that the run is in progress. Saved results remain available.
3. SYS2 and SYS3 search allowed public sources.
4. The system records each search outcome and its date (3.7.2).
5. It saves the results and updates scores, classifications, recommendations, and profiles.

**Postconditions**
- Each selected company shows the outcome and date of its latest search.

**Abnormal paths**
- *A run is already in progress for a company:* a second run is not started for it.
- *A search fails or is incomplete:* the outcome is shown as Incomplete, and earlier results are kept with their original dates.
- *Research for one company fails:* the run continues for the other companies.

#### 3.3.5.3 Functional Requirements

| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ12.1 | The system shall start research for new or changed companies after an import is confirmed | Connects REQ7, REQ11 |
| FREQ12.2 | The system should allow a Marketing Analyst or Sales Rep to refresh research for selected companies | Connects REQ7, REQ9, REQ11 |
| FREQ12.3 | The system shall show the progress, outcome, and date of research | Connects REQ18 |
| FREQ12.4 | A failed or incomplete run shall not delete earlier results | Connects REQ17 |
| FREQ12.5 | The system shall refresh research for each company at least daily, and shall flag a company as stale when its last completed research is older than that interval | Connects REQ11 |

### 3.4 System 4: Scoring & Prioritization
#### System Overview
SYS4 turns fit scores and buying triggers into a ranked list of companies. It calculates an overall fit score (3.4.1), lets users filter and re-rank by capability (3.4.2), explains each ranking (3.4.3), and raises the priority of companies with strong, recent triggers (3.4.4).
#### Data Flows
| Direction | What Passes | Requirements |
| --- | --- | --- |
| SYS1 -> SYS4 | Fit by capability for each company | REQ3, REQ4, REQ5 |
| SYS3 -> SYS4 | Triggers with recency and strength scores, linked capabilities, event dates, and research status | REQ20, REQ22 |
| Marketing Analyst -> SYS4 | Capability filter, and requests to see why a company ranked where it did | REQ5, REQ6 |
| SYS4 -> SYS5 | Scored companies | REQ13, REQ14 |
| SYS4 -> SYS6 | Ranked list with score explanations | REQ4, REQ6, REQ15, REQ16 |
>SYS7 applies to the inputs SYS4 shows: fit scores cite the input spreadsheet and triggers cite their sources (REQ17). Scores calculated by SYS4 are labelled as calculated values. 
#### Objects used by SYS4
| Object | Attributes | Notes |
| --- | --- | --- |
| Company Score | Company, fit score, trigger score, priority score, trigger used, calculation date, research status | Recalculated when its inputs change |
| Ranked List | Selected capabilities, ordered companies with ranks, companies left out and why | A filtered list does not change the stored data |
#### Scoring Model
Scoring Model may be subject to updates during development, but we will start from this base.
>The selected capabilities are all capability categories, unless the user has applied a filter. Each score is on a scale of 0 to 100
| Score | Calculation |
| --- | --- |
| Fit Score | 100 x (0.7 x (highest fit among the scored selected capabilities ÷ 3) + 0.3 x (sum of those fits ÷ (3 x number of scored selected capabilities))) |
| Score for one Trigger | recency x strength (0 to 9) |
| Trigger Score | 100 x (highest single trigger score ÷ 9) |
| Priority Score | 0.7 x fit score + 0.3 x trigger score |
- The fit score mostly rewards the company's strongest capability, with some credit for fitting several.
- A capability is **selected** if it is in the current category list and either no filter is applied or the user included it in the filter.
- A selected capability that a company has not been scored for is still selected, but it is left out of that company's calculation. It is not counted as the highest fit, it adds nothing to the sum, and it is not counted in the number of scored selected capabilities used for the divisor. Its stored value stays "not scored" and is never shown as 0. If none of a company's selected capabilities is scored, the company is listed separately as "not scored" and is not ranked (3.4.1, 3.4.2). Confirm with Sanbor (Section 7, #16).
- A score of **0** is different: it is a scored capability, so it counts in the divisor and lowers the average.
- Only the strongest trigger counts, so a company does not rank higher just because it gets more news coverage.
- A company with no trigger gets no trigger boost: its priority score is 0.7 × fit score. Its trigger score is shown as "No signal found" or by its research status, not as 0.
- Ties are broken by the fit score, then trigger score, then the most recent event date of the trigger used (a company with a date comes before one without), then company name (A to Z). Scores are rounded only for display
**Example with five capability categories:**
| Company | Fit values | Fit score | Strongest trigger | Trigger score | Priority score |
| --- | --- | --- | --- | --- | --- |
| A | 3, 2, 0, 0, 0 | 80.0 | Strength 3, recency 2 | 66.7 | 76.0 |
| B | 3, 3, 2, 0, 0 | 86.0 | No signal found | (none) | 60.2 |

Company B has the better fit, but Company A ranks higher because it has a trigger with strength 3 and recency 2 (a trigger score of 66.7).

**Example with a capability that is not scored** (five categories, "NS" = not scored):

| Company | Fit values | Fit score | Calculation |
| --- | --- | --- | --- |
| C | 3, 2, NS, NS, NS | 95.0 | 100 x (0.7 x 3/3 + 0.3 x 5/(3 x 2)) |
| A | 3, 2, 0, 0, 0 | 80.0 | 100 x (0.7 x 3/3 + 0.3 x 5/(3 x 5)) |

The two companies have the same scores for the two capabilities that both are scored on. Company C ranks higher only because its other three capabilities are unknown, while Company A's are known to be 0. Leaving "not scored" out of the divisor means that adding a new category does not change any company's score until scores are imported for it. Counting "not scored" as 0 in the divisor would give Company C 80.0, but it would also lower every company's score whenever a category is added. This is the main reason the rule needs Sanbor's decision.
#### **3.4.1 System Feature 1: Generate Prioritized Company List**
#### 3.4.1.1 Description & Priority
The system produces a prioritized, scored list of companies based on overall fit (REQ4). Trigger scores also affect the order, as described in 3.4.4.  
**Priority: Must**  
#### 3.4.1.2 Stimulus/Response Sequences
 
**Stimulus**  
An import is confirmed, research results change, capability categories change, or a user opens the company list
 
**Preconditions**
- At least one company imported

**Steps**
1. The system reads each company's fit scores.
2. It calculates the fit score, adds any trigger effect (3.4.4), and calculates the priority score.
3. It sorts the companies by priority score and applies the tie-break rules.
4. Shows each company's rank, name, priority score, fit score, trigger score or status, and calculation date.
5. Sends results to SYS5 and SYS6

**Postconditions**  
- Every company with at least one fit score has a rank and a score.  
- The same inputs on the same date produce the same list.  

**Abnormal Paths**  
- *No companies imported:* the system says that there are no companies and that a spreadsheet must be imported.
- *All of a company's fit scores are 0:* the company stays in the list with a fit score of 0.
- *A company has no fit score for any current category:* it is listed separately as "not scored" and is not ranked.
- *Research is not complete:* the company is ranked using the results available and shows its research status.
- *Calculation fails:* the system reports the failure and keeps the last completed list, labelled with its date.

#### 3.4.1.3 Functional Requirements
| ID | Requirement | Requirement Relation |
| --- | --- | --- |
| FREQ13.1 | The system shall calculate a fit score for each scored company using the scoring model | Specializes REQ4 |
| FREQ13.2 | The system shall rank companies by priority score and apply the tie-break rules | Specializes REQ4 |
| FREQ13.3 | The system shall list companies that cannot be scored separately and say why | Connects REQ18 |
| FREQ13.4 | The system shall show when the scores were calculated and each company's research status | Connects REQ6 |
#### **3.4.2 System Feature 2: Filter and Re-rank Companies** 
#### 3.4.2.1 Description & Priority
The user can filter and re-rank the list by one or more specific capabilities (REQ5)  
**Priority: Must**  

#### 3.4.2.2 Stimulus/Response Sequences

**Stimulus**  
A user selects or clears one or more capability categories.
 
**Preconditions**
- A company list is available

**Steps**
1. The user selects one or more capabilities.
2. The system keeps companies with a fit score above 0 for at least one selected capability.
3. It recalculates each fit score using only the selected capabilities.
4. The system recalculates each trigger score using triggers linked to a selected capability, either first or as another match (3.3.2), plus general signals.
5. The system re-ranks the companies and shows the selected capabilities and the number of companies left out.
6. The user can clear the filter to return to the full list.

**Postconditions**  
- The list, ranks, and explanations match the selected capabilities
- Stored fit scores and triggers are unchanged.  

**Abnormal Paths**  
- *No company matches:* the system says that there are no matches and offers to clear the filter.
- *A company is not scored for any selected capability:* it is listed separately as "not scored", not treated as a score of 0.
- *All selections are cleared:* the full ranked list returns.


#### 3.4.2.3 Functional Requirements
| ID | Requirement | Requirement Relation |
| --- | --- | --- |
| FREQ14.1 | The system shall allow a user to select one or more capabilities | Specializes REQ5 |
| FREQ14.2 | The system shall filter and re-rank the list using the selected capabilities | Specializes REQ5 |
| FREQ14.3 | The system shall show which filter is applied and how many companies are left out | Connects REQ6 |
| FREQ14.4 | The system shall allow the user to clear the filter | Extends REQ5 |

#### **3.4.3 System Feature 3: Explain Company Rankings** 
#### 3.4.3.1 Description & Priority
Each score includes information about why the company was ranked where it was, which helps users compare companies ranked close together (REQ6)  
**Priority: Should**  

#### 3.4.3.2 Stimulus/Response Sequences

**Stimulus**  
A user asks why a company has its rank.
 
**Preconditions**
- The company is in the ranked list

**Steps**
1. The user opens the score explanation.
2. The system shows the fit value for each selected capability, the trigger used with its recency, strength, date, and source, the weights, and the points that fit and the trigger each added.
3. The system shows the tie-break rule used, if any

**Postconditions**  
- The user can see which values produced the score.  

**Abnormal Paths**  
- *No trigger:* the explanation says that no trigger added points and shows the research status.
- *Values changed after the list was shown:* the system says that the list is out of date and offers to refresh it.

#### 3.4.3.3 Functional Requirements
| ID | Requirement | Requirement Relation |
| --- | --- | --- |
| FREQ15.1 | The system shall show the values, weights, and contributions behind each priority score | Specializes REQ6 |
| FREQ15.2 | The system shall identify the trigger used and link to its evidence | Includes REQ17, Connects REQ21 |
| FREQ15.3 | The explanation shall be produced from the same values used to calculate the score | Specializes REQ6 |
| FREQ15.4 | The system should allow two companies' explanations to be compared side by side | Extends REQ6 |
#### **3.4.4 System Feature 4: Incorporate Buying Triggers into Fit Scoring**
#### 3.4.4.1 Description & Priority
Buying trigger recency and strength affect scoring, so that stronger and more recent triggers increase a company's priority (REQ22). The fit score and trigger score are kept separate and combined into the priority score, so users can see the effect of each.  
**Priority: Must**   

#### 3.4.4.2 Stimulus/Response Sequences

**Stimulus**  
SYS3 sends new or updated trigger scores to SYS4
 
**Preconditions**
- A company list is available
- Each trigger received has recency and strength scores

**Steps**
1. The system multiplies recency by strength for each trigger that applies to the selected capabilities.
2. It takes the highest result as the basis of the trigger score. If triggers tie, it uses the one with the most recent event date.
3. It calculates the priority score and re-ranks the list.
4. It records which trigger was used.

**Postconditions**  
- With all else equal, raising a trigger's recency or strength never lowers a company's priority score. 

**Abnormal Paths**  
- *Event date unknown or older than 30 days:* recency is 0, so the trigger adds no points.
- *No trigger found:* no points are added and the status is "No signal found".
- *Research incomplete:* any triggers found are used, and the score is flagged as based on incomplete research.

#### 3.4.4.3 Functional Requirements
| ID | Requirement | Requirement Relation |
| --- | --- | --- |
| FREQ16.1 | The system shall calculate a trigger score from trigger recency and strength | Specializes REQ22, Connects REQ20 |
| FREQ16.2 | The system shall combine the fit score and trigger score into the priority score used for ranking | Specializes REQ22 |
| FREQ16.3 | The system shall recalculate affected scores when triggers or their scores change | Connects REQ20 |
| FREQ16.4 | The system shall distinguish "No signal found" and incomplete research from a calculated trigger score | Connects REQ18 |

### 3.5 System 5: Opportunity & Outreach
#### System Overview
SYS5 uses buying triggers and their evidence from SYS3 to classify each target company and recommend a first outreach step. It uses target roles and contacts from SYS2 when available. SYS6 displays the classification, its reason, and the recommended next step in the company profile. The sales representative decides whether to act on the recommendation and conducts any outreach.

#### Data flows
| Direction | What passes | Requirements |
| --- | --- | --- |
| SYS2 → SYS5 | Target roles and contacts | REQ7–REQ10, REQ14 |
| SYS3 → SYS5 | Buying triggers with evidence, scores, and search outcome | REQ13, REQ14, REQ18, REQ20 |
| SYS4 → SYS5 | Scored companies | REQ13, REQ14 |
| SYS5 → SYS6 | Opportunity classification with reasoning and recommended next step | REQ13–REQ15 |

#### Objects used by SYS5
| Object | Attributes | Notes |
| --- | --- | --- |
| Opportunity classification | Company, classification, reason, supporting sources, trigger search outcome | One classification per company |
| Outreach recommendation | Company, suggested action, supporting trigger and source, capability, contact or role when available | The action may be a research step if no trigger supports outreach |

#### **3.5.1 System Feature 1: Classify Company Opportunities**
#### 3.5.1.1 Description and Priority
The system classifies each company as a **confirmed opportunity** or a **potential need** and explains the evidence behind the classification (REQ13). **Priority: Must.**

Under the draft rule in 3.3, a public supplier call or request for proposals (RFP) that names a capability the seller offers and meets the timing rule qualifies as a confirmed opportunity. Other signals, such as a facility expansion that suggests demand for a seller capability, support a potential need. The rule is pending confirmation with Sanbor.

#### 3.5.1.2 Stimulus/Response Sequences
**Stimulus:** SYS3 returns buying trigger results for a target company.

**Preconditions**
- The company passed input validation in SYS1.
- SYS3 has reported the outcome of the trigger search.

**Steps**
1. The system checks whether any trigger is a supplier call or RFP that names a capability the seller offers and meets the timing rule in 3.3.
2. The system assigns **Confirmed Opportunity** if qualifying evidence is available. Otherwise, it assigns **Potential Need** and explains what evidence is available.
3. The system passes the classification, reason, and any supporting source references to SYS6.

**Postconditions**
- The company profile shows the classification and its reason. When a trigger supports the classification, the profile shows its source.

**Abnormal paths**
- *The completed search finds no trigger:* The profile shows **Potential Need** with the reason "No buying trigger found."
- *The search could not be completed:* The profile shows that the search is incomplete. The system classifies the opportunity using the evidence found so far.

#### 3.5.1.3 Functional Requirements
| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ17.1 | The system shall classify each target company as a confirmed opportunity or a potential need and provide a reason for the classification. | Implements REQ13 |
| FREQ17.2 | The system shall cite the supporting source when the classification relies on a buying trigger. | Includes REQ17 |
| FREQ17.3 | The system shall distinguish a completed search that found no trigger from a search that could not be completed. | Supports REQ18 |

#### **3.5.2 System Feature 2: Recommend Outreach Next Steps**
#### 3.5.2.1 Description and Priority
The system recommends a first action the sales representative can take based on an identified buying trigger (REQ14). **Priority: Should.** The recommendation identifies the relevant trigger and seller capability and points the representative to a contact, target role, or published supplier channel when available.

#### 3.5.2.2 Stimulus/Response Sequences
**Stimulus:** SYS5 has classified a target company.

**Preconditions**
- The buying trigger search outcome is available. Target roles and contacts may also be available.

**Steps**
1. The system selects a buying trigger that supports the classification and an outreach action. If several triggers qualify, it picks the one with the highest strength score, then the highest recency score, then the most recent event date. If the triggers are still tied, it may use any of the tied triggers.
2. If the trigger source provides supplier submission instructions, the recommendation directs the representative to those instructions. Otherwise, it uses the relevant contact or target role when available.
3. The system provides one suggested action and its supporting source reference to SYS6 for display in the company profile.

**Postconditions**
- The representative can see the suggested action and any trigger that supports it.

**Abnormal paths**
- *A target role is available but no named contact is found:* The recommendation names the role and includes its department or facility when available.
- *Only an NMSDC contact is available:* The recommendation may suggest asking the NMSDC contact for an introduction. The profile labels the contact as the NMSDC entry point.
- *A trigger is available but no contact, role, or supplier channel is available:* The recommendation suggests reviewing the cited source for the relevant department or a public supplier contact.
- *No buying trigger supports an outreach action:* The profile shows the search outcome and suggests reviewing the available company information.
- *An incomplete search finds a trigger that supports outreach:* The profile shows the recommendation and flags the search as incomplete.

#### 3.5.2.3 Functional Requirements
| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ18.1 | When a buying trigger supports an outreach action, the system should recommend one first step and identify the trigger and its source. | Implements REQ14, supports REQ17 |
| FREQ18.2 | The system should use available supplier instructions, contact information, or target roles to make the recommendation actionable. | Connects REQ7–REQ10 |
| FREQ18.3 | If no buying trigger supports an outreach action, the system should display the search outcome and suggest a research step. | Connects REQ14, REQ18 |

### 3.6 System 6: Profiles & Export

#### System Overview

SYS6 brings the results of the other systems together. It builds one profile for each company (3.6.1) and exports the company list and profiles (3.6.2). SYS6 does not change scores, classifications, or research results.

#### Data Flows

| Direction | What passes | Requirements |
| --- | --- | --- |
| SYS2 → SYS6 | Target roles, contacts, NMSDC entry-point contact, facilities, and their sources | REQ7–REQ10, REQ15 |
| SYS3 → SYS6 | Buying triggers, evidence, scores, and research status | REQ11, REQ12, REQ15, REQ20, REQ21 |
| SYS4 → SYS6 | Fit values, ranked list, and score explanations | REQ4, REQ6, REQ15 |
| SYS5 → SYS6 | Classification with reasoning, and the recommended next step | REQ13–REQ15 |
| SYS6 → Sales Rep | Company profiles, ranked list, and export files | REQ15, REQ16 |

SYS7 applies to everything SYS6 shows or exports (REQ17–REQ19).

#### Objects used by SYS6

| Object | Attributes | Notes |
| --- | --- | --- |
| Company profile | Company details, fit, scores, facilities, target roles, contacts, NMSDC entry point, triggers, classification, next step, research status, last updated | One per company, assembled from other systems' data |
| Export file | Type, format, contents, filter used, creation date | A copy of the data at one point in time |

#### **3.6.1 System Feature 1: Generate Company Profiles**

#### 3.6.1.1 Description and Priority

The system presents one profile per company that combines fit, target roles and contacts, buying triggers, opportunity classification, and a recommended next step (REQ15). **Priority: Must.**

#### 3.6.1.2 Stimulus/Response Sequences

**Stimulus:** A user selects a company from the company list.

**Preconditions**
- The company exists in the system.

**Steps**
1. The user selects a company.
2. The system displays its profile using the saved results.
3. The user selects a source reference.
4. The system displays the saved source information and the link, if there is one.

**Postconditions**
- The user can review the company's information and supporting evidence.

**Abnormal paths**
- *Profile cannot be loaded:* the system displays an error message.
- *No contact or trigger found:* the profile says so (REQ18).
- *Research not finished:* each affected section shows its search outcome state (3.7.2).
- *No recommendation supported by a trigger:* the profile shows the research step suggested by SYS5.

#### 3.6.1.3 Functional Requirements

| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ19.1 | The system shall present one profile per company containing fit, target roles and contacts, buying triggers, opportunity classification, and a recommended next step or research step | Specializes REQ15 |
| FREQ19.2 | The profile shall show a source reference for each fact | Includes REQ17 |
| FREQ19.3 | The profile shall show the NMSDC entry-point contact separately from found contacts | Connects REQ10 |
| FREQ19.4 | The profile shall show the research status of contact and trigger results, when they were last updated, and the age of each trigger, and shall warn when research is stale | Includes REQ18 |

#### **3.6.2 System Feature 2: Export Lists and Profiles**

#### 3.6.2.1 Description and Priority

The company list and profiles can be exported to a spreadsheet or document (REQ16). **Priority: Must.**

Proposed for the first release: the full or filtered list exports to .xlsx or .csv, and an individual profile exports to PDF.

| Export | Included (proposed) |
| --- | --- |
| Company list | Rank, company name, industry/sector, OEM/manufacturer type, fit by capability, fit score, trigger score or status, priority score, classification and reason, next step, supporting source references, research status, applied filter, export date |
| Company profile | Everything shown in the profile, including sources, dates, verification statuses, and the labelled NMSDC entry point |

#### 3.6.2.2 Stimulus/Response Sequences

**Stimulus:** A user selects an export action.

**Preconditions**
- Company information is available to export.

**Steps**
1. The user chooses to export the current list or an individual profile.
2. The user chooses a format offered for that export.
3. The system prepares the file. A list export keeps the current filter and order.
4. The system provides the file to the user.

**Postconditions**
- The user has a file for use outside the application.
- Application data is unchanged.

**Abnormal paths**
- *Export fails:* the system says so and does not provide a partial file.
- *Filtered list is empty:* the system says there is nothing to export.
- *Information is missing or unverified:* the file shows the same missing, status, or "Unverified" label as the application.

#### 3.6.2.3 Functional Requirements

| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ20.1 | The system shall export the full or filtered company list to a spreadsheet | Specializes REQ16 |
| FREQ20.2 | The system shall export an individual company profile to a document | Specializes REQ16 |
| FREQ20.3 | Exports shall keep source references, verification statuses, and missing-information statements | Includes REQ17, REQ18 |
| FREQ20.4 | Exports shall keep the NMSDC entry-point contact labelled and separate | Connects REQ10 |

### 3.7 System 7: Evidence & Data Integrity
#### System Overview

SYS7 is different from the other six systems. It is not a step in the pipeline. It is a set of rules that the other systems apply whenever they store or show information. It has three rules:

1. **Every fact cites a source** (3.7.1, REQ17).
2. **Missing information is stated.** The system says when nothing was found, and keeps that separate from "not searched yet" and "search could not be completed" (3.7.2, REQ18).
3. **Only allowed sources are used:** the input spreadsheet and publicly available information (3.7.3, REQ19).

SYS7 applies inside SYS1, SYS2, SYS3, SYS5, and SYS6. A fact that breaks one of these rules is not shown to the user.

##### Data flows

| Direction | What passes | Requirements |
| --- | --- | --- |
| SYS7 → SYS1, SYS2, SYS3 | Allowed source list and the fields a source reference must include | REQ17, REQ19 |
| SYS1, SYS2, SYS3 → SYS7 | Each item found, with its source, to be checked before it is stored | REQ17, REQ19 |
| SYS2, SYS3 → SYS7 | The outcome of each search (found, none found, incomplete) | REQ18 |
| SYS7 → SYS5 | Search outcomes, so a classification can tell "no trigger found" from "search incomplete" | REQ13, REQ18 |
| SYS7 → SYS6 | Source references for each fact, and the statements to show for empty sections | REQ15, REQ17, REQ18 |
| SYS7 → Marketing Analyst *(proposed)* | Log of excluded and flagged items, with reasons, for review | REQ17, REQ19 |

#### Objects used by SYS7

| Object | Attributes | Notes |
| --- | --- | --- |
| Source reference | Source type (input spreadsheet or public source), source category, link or document name, publisher, publication date, retrieval date, excerpt or summary, link status | Every fact links to one or more. For spreadsheet data the reference is the import and row number. The trigger **evidence** in SYS3 is a source reference with all fields filled in |
| Search outcome | Company, search area (target roles, named contacts, buying triggers), state, date run, source categories checked, source categories that could not be reached | One per company per search area. Replaced each time the search runs again |
| Allowed source list | Source category, allowed or not allowed, conditions of use, reason | Maintained by the development team. Not edited by users in the initial release |
| Excluded item | Company, item description, source, reason excluded, date | Kept for review. Never shown as a fact |

#### Search outcome states

Used by SYS2, SYS3, SYS5, and SYS6 whenever a section of the profile could be empty.

| State | Meaning | What the profile shows (example) |
| --- | --- | --- |
| Not yet searched | No search has run for this company and area | "Research pending" |
| Found | Every planned source category was reached, and at least one item passed the SYS7 checks | The items, each with its source |
| None found | Every planned source category was reached and nothing was found | Contacts: "No named contact found (searched 28-11-2026)". Triggers: "No signal found" (3.3.1) |
| Incomplete | One or more source categories could not be reached. Any items found are still shown | "Search incomplete: job postings could not be reached", with any items found |
| Not provided | The value comes from the input spreadsheet and the cell was blank | "No facility data provided" |

"Not provided" describes the input. "None found" describes research. The two are never merged, so the user can tell whether to fix the spreadsheet or accept that public sources had nothing.

#### Allowed source list (draft)

| Source category | Allowed? | Conditions |
| --- | --- | --- |
| Input spreadsheet | Yes | Cited by import and row number |
| Company websites | Yes | Page must be public, with no login |
| Press releases | Yes | Must have a named publisher (the company or a wire service) |
| News and business publications | Yes | Must have a named publisher. Articles behind a paywall are not used |
| Job postings | Yes | Must be publicly listed. The posting date is the event date |
| Public professional profiles | Yes, with conditions | Only information the person has made public, and only where the site's terms allow it. |
| Content behind a login or paywall | No | A reader could not check it (see 3.3.4) |
| Private or paid company databases | No | Outside project scope (1.3) |
| Items with no named publisher, rumors, or anonymous posts | No | Not reliable enough to cite (see 3.3.1) |
| Guessed or generated contact details (for example, an email built from a name pattern) | No | Not a source. The system never guesses contact details (see 3.2.3) |

#### 3.7.1 System Feature 1: Cite Sources for All Facts

##### 3.7.1.1 Description and Priority

Every fact shown, including contacts, triggers, and facilities, cites a source (REQ17). **Priority: Must.**

A **fact** is anything the system presents as true about a company: a facility, a target role found at the company, a named contact, a buying trigger, or an input value such as industry or NMSDC contact. A **derived result** is something the system works out from facts: a score, a ranking, a classification, a recommended next step, or a role suggested from the catalogue. Derived results do not cite an outside source. Instead, they name the facts and the rule they were built from. If AI or summarization tools are used (see 2.8.2), their output counts as a derived result and must cite the sources it summarizes.

##### 3.7.1.2 Stimulus/Response Sequences

**Stimulus:** SYS1, SYS2, or SYS3 produces a fact to store, or SYS6 shows a fact on a profile or in an export.

**Preconditions**
- The fact came from the input spreadsheet or from a source that passed 3.7.3.

**Steps**
1. The system that produced the fact attaches at least one source reference.
2. SYS7 checks that the reference has the required fields for its source type:
   - Input spreadsheet: import and row number.
   - Public source: link or document name, publisher, retrieval date, and publication date when the source gives one.
3. If the reference is complete, the fact is stored with it and passed on.
4. When the fact is shown, SYS6 places the citation next to it. The user can select the citation to see the source details and open the link.
5. For a derived result, the system shows the facts and the rule it used (for example, "Potential Need: facility expansion, 14-09-2026, source: company press release").

**Postconditions**
- Every fact shown has at least one source reference the user can open.
- Every derived result names the facts and the rule behind it.

**Abnormal paths**
- *Fact has no source reference:* it is not stored or shown, and it is recorded as an excluded item with the reason "no source".
- *Reference is missing a required field:* the fact is not shown, and is recorded as an excluded item naming the missing field. A missing publication date is allowed for facilities and contacts if the source does not give one, and the date is shown as "unknown". A trigger must have an event date (3.3.1).
- *Source link stops working:* the fact stays, the saved excerpt and retrieval date are shown, and the link is marked unavailable (same rule as 3.3.4).
- *Two sources disagree about the same fact:* both are shown, each with its own source. For contacts, both are marked Unverified (3.2.3).
- *Facility in the input has no listed source:* it is not used or shown, and SYS1 reports a Warning (3.1.2).

##### 3.7.1.3 Functional Requirements

| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ21.1 | The system shall link every stored fact to at least one source reference | Implements REQ17 |
| FREQ21.2 | A source reference for public information shall include a link or document name, the publisher, the retrieval date, and the publication date when available | Specializes REQ17 |
| FREQ21.3 | A source reference for spreadsheet data shall name the import and the row number | Specializes REQ17; Connects REQ1 |
| FREQ21.4 | The system shall not show a fact that has no complete source reference | Specializes REQ17 |
| FREQ21.5 | Each derived result (score, ranking, classification, recommendation, or catalogue role) shall name the facts and rule it is based on | Connects REQ6, REQ13, REQ14 |
| FREQ21.6 | The user shall be able to open the source of any fact from the company profile | Connects REQ15 |
| FREQ21.7 | Exports shall include the source reference for each fact | Connects REQ16 |

#### 3.7.2 System Feature 2: Report Missing Contacts and Triggers

##### 3.7.2.1 Description and Priority

When no contact or trigger is found, the system says so (REQ18). **Priority: Must.** An empty section must never look the same as a section that has not been searched yet. REQ18 names contacts and triggers, but the same search outcome states are applied to every part of a profile that can be empty: target roles, named contacts, buying triggers, facilities, and the NMSDC contact.

##### 3.7.2.2 Stimulus/Response Sequences

**Stimulus:** A search in SYS2 or SYS3 finishes or fails, or SYS6 shows a profile section with no items.

**Preconditions**
- The company passed SYS1 validation.

**Steps**
1. When a search starts, the system records which source categories it plans to check.
2. When the search ends, the system records a search outcome with the state, the date, and which source categories were reached.
3. If any planned source category could not be reached, the state is **Incomplete**. Otherwise, it is **Found** if there are items and **None found** if there are none.
4. SYS6 shows the matching statement in place of the empty section, with the search date.
5. SYS5 uses the state when classifying the company, so that "No buying trigger found" is only given after a complete search (3.5.1).
6. Empty results are kept empty. They are never stored as a score of 0.

**Postconditions**
- Every profile section that can be empty shows either items or a statement of its state.
- The statement tells the user whether information is missing from the input, was not found, or was not fully searched.

**Abnormal paths**
- *Some source categories fail but items are still found:* the state is **Incomplete**, and the items are still shown.
- *The search is run again:* the profile shows the new state and date. If the new search is incomplete, earlier results are kept with their original dates.
- *Input cell is blank* (for example, no NMSDC contact or no facility data): the state is **Not provided** and the profile says so (3.2.2, 3.2.4).
- *Search never started* (for example, research is still queued): the state is **Not yet searched** and the profile shows "Research pending".

##### 3.7.2.3 Functional Requirements

| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ22.1 | The system shall record a search outcome for each company and search area (target roles, named contacts, buying triggers) | Implements REQ18 |
| FREQ22.2 | When a complete search finds nothing, the system shall say so in place of the empty section and show the search date | Implements REQ18 |
| FREQ22.3 | The system shall show "None found", "Incomplete", and "Not yet searched" as different states | Specializes REQ18; Connects FREQ8.4, FREQ17.3 |
| FREQ22.4 | The system shall show missing input values as "not provided", separately from research that found nothing | Specializes REQ18; Connects FREQ2.6 |
| FREQ22.5 | The system shall not store missing results as a score of 0 or fill them in | Connects REQ20, FREQ2.5 |
| FREQ22.6 | Exports shall include the state statement for each empty section | Connects REQ16 |

#### 3.7.3 System Feature 3: Restrict Information Sources

##### 3.7.3.1 Description and Priority

The system can only use the provided input spreadsheet and publicly available information (REQ19). **Priority: Must.** In practice this means every item is checked against the allowed source list above before it is stored. Items that fail the check are excluded and logged, never shown.

##### 3.7.3.2 Stimulus/Response Sequences

**Stimulus:** SYS2 or SYS3 retrieves an item from an outside source, or SYS1 reads a value from the spreadsheet.

**Preconditions**
- The allowed source list is available.

**Steps**
1. The system identifies the source category of the item (for example, press release or job posting).
2. It checks the category against the allowed source list.
3. It checks the conditions of use: the page is public with no login or paywall, the publisher is named, and the excerpt can be saved.
4. If every check passes, the item is passed on with its source reference (3.7.1).
5. If any check fails, the item is discarded and recorded as an excluded item with the reason.

**Postconditions**
- Every stored item comes from the input spreadsheet or an allowed public source.
- Every excluded item has a recorded reason.

**Abnormal paths**
- *Source category cannot be identified:* the item is not used and is recorded as an excluded item for review.
- *Spreadsheet value:* the input spreadsheet is always an allowed source, so steps 2 and 3 are skipped. SYS1 validation (3.1.2) still applies.
- *Page needs a login or payment:* the item is not used (same rule as 3.3.4).
- *Source was public when retrieved but later moves behind a login:* the item is kept with its saved excerpt and retrieval date, and the link is marked unavailable.
- *A site's terms of use do not allow automated access:* the site is not searched.
- *A user supplies a document* (for example, a pdf): it is not used. REQ19 allows only the input spreadsheet and publicly available information.

##### 3.7.3.3 Functional Requirements

| ID | Requirement | Relation |
| --- | --- | --- |
| FREQ23.1 | The system shall use only the input spreadsheet and source categories on the allowed source list | Implements REQ19 |
| FREQ23.2 | The system shall not use content that requires a login, payment, or private access | Specializes REQ19 |
| FREQ23.3 | The system shall not use items that have no named publisher | Specializes REQ19 |
| FREQ23.4 | The system shall not guess or generate contact details | Specializes REQ19; Connects FREQ6.5 |
| FREQ23.5 | The system shall record each excluded item and the reason it was excluded | Connects REQ19 |
| FREQ23.6 | The system should not search sites whose terms of use do not allow automated access | Connects REQ19 |

<div style="page-break-after: always;"></div>

## 4. System Interactions
### 4.1 System Interaction Overview
 
Data enters through SYS1. SYS2 and SYS3 add public research. SYS4 ranks companies, SYS5 classifies them and recommends next steps, and SYS6 presents and exports the results. SYS7's rules apply throughout. Section 2.7 shows the diagram and lists each flow.
 
A **research run** is one pass of SYS2 and SYS3 over one or more companies (3.3.5). A run starts when an import is confirmed or when a user requests a refresh. Opening a profile shows saved results and does not start a search.
 
### 4.2 Data Flow Between Systems
 
The numbers refer to the flows in Section 2.7.
 
| Stage | What happens | Flows |
| --- | --- | --- |
| 1. Import | SYS1 validates the spreadsheet and saves accepted rows after confirmation | 1 |
| 2. Research | SYS2 and SYS3 receive company data and search public sources | 2, 3 |
| 3. Scoring | SYS4 combines fit from SYS1 with trigger scores from SYS3. It can rank by fit before research finishes | 4, 5 |
| 4. Assessment | SYS5 classifies each company and recommends a next step | 6, 7 |
| 5. Presentation | SYS6 builds profiles, the list view, and exports | 8–11 |
| On request | The user filters or re-ranks, or asks for an explanation | 12 |
 
When data changes, only what depends on it needs to be updated:
 
| Change | Update |
| --- | --- |
| Import confirmed | Company data, research for new or changed companies, scores, classifications, and profiles |
| Category added or renamed | Category names, scores, and profiles. A change in meaning may also require new research |
| Research run finishes | Contacts, triggers, scores, classifications, recommendations, and profiles |
| Date changes | Trigger recency, then scores, recommendations, and profiles. Recalculate daily and at the end of each research run |
 
If research for one company fails, processing continues for the others.
 
### 4.3 External Information Sources
 
| Source | Used by | Used for |
| --- | --- | --- |
| Company websites | SYS2, SYS3 | Roles, contacts, and company developments |
| Press releases | SYS2, SYS3 | Named people and buying triggers |
| News and business publications | SYS2, SYS3 | Named people and buying triggers |
| Job postings | SYS2, SYS3 | Evidence of roles and hiring triggers |
| Public professional profiles | SYS2 | Contacts and job titles |
 
All sources are subject to 3.7.3. Facilities come only from the input spreadsheet in this version (FREQ5.2).
 
### 4.4 User-System Interactions
 
| User | Action | System response | Systems |
| --- | --- | --- | --- |
| Marketing Analyst | Uploads a spreadsheet | Validation report and import summary | SYS1 |
| Marketing Analyst | Confirms or cancels an import | Saves accepted rows, or leaves data unchanged | SYS1 |
| Marketing Analyst | Adds or edits a category | Updated category list | SYS1 |
| Marketing Analyst, Sales Rep | Requests a research refresh | Research status and updated results | SYS2, SYS3, SYS7 |
| Marketing Analyst, Sales Rep | Filters the list or opens a ranking explanation | Re-ranked list or explanation | SYS4 |
| Sales Rep | Opens a company profile or source | Profile or source details | SYS6, SYS7 |
| Sales Rep | Exports a list or profile | Export file | SYS6 |

<div style="page-break-after: always;"></div>

## 5. External Interface Requirements
>Items in this section are proposed unless they restate a REQ.
 
### 5.1 User Interfaces
 
| Screen | Contents |
| --- | --- |
| Import | File selection, supported formats, validation report, import summary, confirm and cancel |
| Categories | Category list with add and edit actions |
| Company list | Ranked companies, scores, classification, research status, capability filter, score explanation, export |
| Company profile | All profile content (3.6.1), source references, refresh, export |
 
- The interface shall use plain language and show clear loading, empty, and error states.
- Verification status, classification, and warnings shall be shown in text, not by color alone.
- The NMSDC entry point shall appear in its own labelled block.
### 5.2 Spreadsheet Input Interface
 
- Input is a spreadsheet file in .xlsx or .csv format.
- Fields and validation rules are listed in Section 3.1.
- A downloadable template should be provided.
### 5.3 Export Interfaces
 
- Formats and contents are listed in 3.6.2.
- Exported files should open in common spreadsheet and PDF applications.
- Each export shall include its creation date, and a list export shall identify any applied filter.
- Source links should be written out so that they can be followed outside the application.
### 5.4 Public Information Sources
 
- Sources are listed in Section 4.3 and restricted by 3.7.3.
- The system reaches them over the internet. 
- For each retrieval used as evidence, the system shall record the link or document name and the retrieval date.
- The system shall handle unavailable pages, timeouts, and usage limits by marking the affected research Incomplete.
### 5.5 Software Interfaces
 
- The frontend and backend communicate through a web API (2.8.1).
- API errors shall give the frontend enough detail to show a useful message without exposing sensitive internal details.
- The data exchanged for company profiles, validation errors, research status, and source references will be defined during design.
<div style="page-break-after: always;"></div>

## 6. Other Nonfunctional Requirements
>The numbers and security requirements below are proposed targets for the team and stakeholders to confirm. NFR means nonfunctional requirement.
 
### 6.1 Performance Requirements
 
Test size: 500 companies and 10 users at the same time. The current Sanbor sheet has 83 companies.
 
| ID | Requirement |
| --- | --- |
| NFR1 | The company list shall load, filter, and re-rank within 2 seconds in at least 95% of test requests |
| NFR2 | A saved company profile shall load within 3 seconds in at least 95% of test requests |
| NFR3 | Validation of a 500-row spreadsheet shall finish within 30 seconds |
| NFR4 | Research shall run in the background, show its progress, and leave saved results usable. Research for one company shall finish, or be marked Incomplete, within 5 minutes |
| NFR5 | A list or profile export shall finish within 30 seconds |
 
### 6.2 Data Accuracy and Reliability
 
| ID | Requirement |
| --- | --- |
| NFR6 | A failed import, category change, or score calculation shall not leave partly saved data |
| NFR7 | A failed research run shall not delete earlier results |
| NFR8 | The same data, scoring rules, and calculation date shall produce the same scores and order |
| NFR9 | Before release, the team shall manually compare a sample of researched facts with their cited sources and record the error rate. Proposed method: take at least 30 facts (contacts, triggers, and facilities) chosen at random across at least 10 companies, with at least 5 of each fact type where that many exist. A fact is an error if its cited source cannot be opened, does not state the fact, or gives a different name, title, date, or place. For triggers, an event date outside the 30-day freshness window is also an error. Proposed pass mark: at least 90% of sampled facts are correct, and the error rate is reported for each fact type. The sample size and pass mark need confirmation by the team and Sanbor (Section 7, #14) |
| NFR10 | Saved data shall remain available after the application restarts, and a backup and restore method shall be tested |
 
### 6.3 Security and Privacy Requirements
 
None of REQ1–REQ22 covers sign-in or access control. Confirm these with stakeholders, especially if more than one seller organization will use the application.
 
| ID | Requirement |
| --- | --- |
| NFR12 | One seller organization shall not be able to access another's data, including its companies, scores, research results, and exports |
| NFR13 | Data sent between the browser, backend, and external services shall be encrypted in transit using HTTPS with TLS 1.2 or higher (TLS 1.3 preferred) and valid certificates, and plain HTTP requests shall be redirected to HTTPS. Stored data and backups should be encrypted at rest using the database or hosting provider's built-in encryption (for example AES-256). The provider is not yet chosen (2.8.2) |
| NFR14 | Passwords and service keys shall not be stored in source code. Passwords shall be stored only as salted hashes made with a slow password-hashing algorithm such as Argon2id or bcrypt |
| NFR15 | Uploaded files shall be checked for type and size, and their contents shall never be run as code |
| NFR16 | Exports shall prevent imported or collected text from running as spreadsheet formulas |
| NFR17 | The system shall collect only the business contact information needed for outreach and provide a way to correct or remove it |
| NFR18 | Spreadsheet data shall not be sent to a third-party service without approval from the organization that provided it |

### 6.4 Usability Requirements
 
| ID | Requirement |
| --- | --- |
| NFR20 | In user testing, at least 4 of 5 intended users shall complete their main tasks without help |
| NFR21 | Error messages shall say what went wrong and what the user can do next |
| NFR22 | Main tasks shall work with a keyboard, and the interface should aim to meet WCAG 2.1 Level AA |
| NFR23 | The application shall work in current versions of Chrome, Edge, Firefox, and Safari |
 
### 6.5 Maintainability and Scalability
 
| ID | Requirement |
| --- | --- |
| NFR24 | Scoring weights, recency ranges, the role catalogue, and trigger types shall be stored separately from the main program logic so they can be changed easily |
| NFR25 | Search and AI services, if used, should be replaceable without changing the other systems |
| NFR26 | Scoring and validation rules shall have automated tests |
| NFR27 | Errors and research failures shall be logged without passwords or service keys |
| NFR28 | The data design should allow more companies, categories, and seller organizations to be added without redesigning the seven systems |
<div style="page-break-after: always;"></div>

### 6.6 Verification and Testing Requirements
The following requirements define how the system shall be tested to verify that functional and nonfunctional requirements are satisfied.

| ID | Requirement |
| --- | --- |
| NFR29 | Each functional and nonfunctional requirement shall be associated with at least one documented test case or verification method |
| NFR30 | Unit testing shall verify the correctness of individual components and their associated business logic |
| NFR31 | Integration testing shall verify that data is transferred and processed correctly between all seven systems |
| NFR32 | Testing shall include valid and invalid inputs, missing data, and boundary values where applicable.  |
| NFR33 | Regression testing shall be performed following changes that may affect previously verified functionality |
| NFR34 | Test results shall be documented with the associated requirement ID, expected result, actual result, and pass/fail status. |
| NFR35 | Failed test cases shall be documented and retested after corrective changes are made. | 

## 7. Open Technical Decisions

>"Needed before" shows when the decision must be made. **Implementation** means that the listed features cannot be designed or built reliably until it is settled. **Release 1** means that the work can start, but the system cannot be accepted without it. The suggested order is: #9 and #16, #7 and #8, #13 and #12, #3 and #4, #1, #2, and #15, then the rest.

| # | Decision needed | Ask | Section | Blocks | Needed before |
| --- | --- | --- | --- | --- | --- |
| 1 | Is the Marketing Analyst role useful? | Curt, Jared | 2.3.1 | Import and category screens, permissions | Implementation |
| 2 | Should Curt or an NMSDC admin have a role? | Team, stakeholders | 2.3.1 | Roles, sign-in, access across organizations | Implementation |
| 3 | Column names, file formats, fit scale, NMSDC contact format, facility layout, and OEM/manufacturer values (proposed in 3.1, Spreadsheet Format) | Sanbor | 3.1, 5.2 | Import (3.1.1), validation (3.1.2), template | Implementation |
| 4 | Re-import behavior, deleting or archiving categories, and editing fit scores in the application. What happens to scores when a category's meaning changes? | Team, Sanbor | 3.1 | Import and category management (3.1.2, 3.1.3) | Implementation |
| 5 | Role catalogue, and who can add rules for new categories | Sanbor, team | 3.2, 3.3 | Target roles (3.2.1, 3.2.2) | Implementation |
| 6 | Contact verification rule and one-month source limit | Team, Sanbor | 3.2.3 | Named contacts (3.2.3), accuracy checks (NFR9) | Implementation |
| 7 | Trigger types, strength rules, and the rule for a confirmed opportunity, including how long a supplier call counts and the 30-day trigger window | Sanbor | 3.3, 3.5 | Triggers (3.3), classification (3.5.1), trigger scoring (3.4.4) | Implementation |
| 8 | Should a supplier call count if it names a capability for which the company's fit is 0 or "not scored"? FREQ9.3 currently blocks the link for a fit of 0 | Sanbor | 3.3.2, 3.5.1 | Trigger linking (3.3.2), classification (3.5.1) | Implementation |
| 9 | Scoring formula and weights, and how they relate to the existing spreadsheet fit score. Should confirmed opportunities always rank first? | Sanbor | 3.4 | Scoring, ranking, and score explanations (3.4) | Implementation |
| 10 | When research runs (at least once a day) and who can refresh it | Team, stakeholders | 3.3.5, 4.1 | Research runs (3.3.5), cost of search and AI services | Implementation |
| 11 | Profile fields for the first release, and export formats and contents | Sales reps | 3.6 | Profiles and exports (3.6) | Implementation |
| 12 | Allowed sources, collection methods, and terms of use | Team | 3.7.3, 5.4 | Research design (3.3.5, 3.7.3), budget | Implementation |
| 13 | Sign-in, access control, data retention, and use of third-party services | Stakeholders | 6.3 | Architecture, hosting, security requirements (NFR11 to NFR19) | Implementation |
| 14 | Performance, accuracy, and usability targets. Accuracy still needs a confirmed sample size and pass mark (NFR9 proposes 30 facts and 90%) | Team, stakeholders | 6 | Test plan, release acceptance | Release 1 |
| 15 | How should a capability that a company is not scored for count in the fit score? (proposed in 3.4, Scoring Model) | Sanbor | 3.4 | Fit score, filtering, ranking (3.4.1, 3.4.2) | Implementation |

<div style="page-break-after: always;"></div>

## Appendix A. Glossary and References

### A.1 Glossary

Terms are listed alphabetically. Terms marked *(proposed)* are not yet confirmed (Section 7).

| Term | Meaning |
| --- | --- |
| Administrator *(proposed)* | The user who creates and removes accounts for one seller organization (2.3.3) |
| Buying trigger | A dated, sourced event from the last 30 days that suggests a target company may need something the seller offers, such as a facility expansion or a posted supplier call (3.3) |
| Capability category | A product or service the seller offers and can score a company against, such as Wire Harness or Box Build / Full Device. The seller's list of categories can be edited (3.1.3) |
| Confirmed opportunity | A company with a public supplier call or request for proposals (RFP) that names a capability the seller offers and is still open, or is dated within 30 days if it states no deadline *(proposed, 3.3, 3.5.1)* |
| Contact | A named person in a target role, with published business contact details, a source, and a verification status (3.2.3) |
| EMSDC | The Eastern Minority Supplier Development Council, which sponsors the project. Curt is the project sponsor |
| Evidence | The record behind a trigger: the source link or document, publisher, publication date, retrieval date, and an excerpt or summary of what the source says (3.3.4) |
| Freshness window | How recent a buying trigger's event must be to count: 30 days before the research date, configurable *(proposed, 3.3)* |
| Facility | A plant, business unit, or location of a target company, with its address and what is made there (3.1, 3.2.2) |
| Fit | How well a target company's products match a capability the seller offers. Each capability is scored 0 to 3 in the input spreadsheet: 3 is strong or direct fit, 0 is low fit. A capability with no score is "not scored" |
| Fit score | The 0 to 100 score for a company's overall fit, calculated from its capability scores (3.4, Scoring Model). It is different from the Total Fit (0 to 15) in Sanbor's spreadsheet |
| FREQ | Feature Requirement ID: a numbered requirement inside a system feature (1.2, Appendix B) |
| Incomplete | A research outcome meaning that a search could not be completed. It is different from "None found" (3.7.2) |
| NMSDC | The National Minority Supplier Development Council, which certifies minority-owned businesses |
| NMSDC entry-point contact | The corporate supplier-diversity contact from the NMSDC member list. A way in, not the decision-maker, and always shown apart from contacts the system finds (3.2.4) |
| None found | A research outcome meaning that a complete search found nothing (3.7.2) |
| Not scored | A capability that has no fit score for a company. It is not the same as a score of 0, and it is never stored or shown as 0 (3.1.3, 3.4) |
| Not yet searched | A research outcome meaning that no search has run yet (3.7.2) |
| OEM | Original equipment manufacturer. Used in the input spreadsheet as the OEM / Manufacturer Type of a target company |
| Potential need | A company whose signals suggest a need but that has no qualifying supplier call. Every trigger other than a qualifying supplier call supports a potential need (3.5.1) |
| Priority score | The 0 to 100 score used for ranking: 0.7 × fit score + 0.3 × trigger score (3.4) |
| Priority tier | The A, B, or C band in Sanbor's spreadsheet, set from Total Fit. A is 13 or more, B is 10 to 12, and C is under 10. The scoring model in 3.4 does not use it |
| Recency score | How recent a trigger is: 3 for 7 days or less, 2 for 8 to 14 days, 1 for 15 to 30 days, and 0 for older or undated *(proposed, 3.3.3)* |
| Research run | One pass of SYS2 and SYS3 over one or more companies, covering target roles, named contacts, and buying triggers (3.3.5) |
| Seller organization | The NMSDC member using the application. Sanbor is the first. It owns the capability list and the users (2.3) |
| Source reference | The link or document name, publication or retrieval date, and (for spreadsheet data) the import and row that support a fact (3.7.1) |
| Strength score | How directly a trigger points to demand for a specific capability: 3 states a need or a supplier search, 2 implies demand, 1 is a general change *(proposed, 3.3.3)* |
| SYS | System ID: one of the seven major systems, SYS1 to SYS7 (2.4) |
| Target company | A company the seller may approach. One row of the input spreadsheet |
| Target role | A job function to approach at a target company, such as a sourcing manager at one facility. It is not a named person (3.2.1) |
| Trigger score | 100 × (the strongest single trigger's recency × strength ÷ 9) (3.4) |
| Unverified | A contact that does not meet every condition of the verification rule (3.2.3) |
| Verified | A contact for whom a source names the person, title, and company; the source is the company's own website or release, or a second independent source agrees; the information is dated within the last month; and no source conflicts *(proposed, 3.2.3)*. It does not mean that an email address or phone number works |

### A.2 References

| Reference | Used for |
| --- | --- |
| Sanbor prospect workbook, "OEM Prospects" worksheet, supplied by Sanbor | Input format (3.1), fit scale, priority tiers, and the test data of 83 companies |
| NMSDC corporate members list (PDF, May 29, 2026), supplied by Sanbor | The NMSDC entry-point contact (3.2.4) |
| Stakeholder meeting notes and emails from EMSDC (Curt) and Sanbor (Jared) | Project scope, the original requirement list (REQ1 to REQ22), and requests for buying triggers, target roles, and confirmed versus potential opportunities |
| Software Requirements Specification template provided for the course (based on IEEE Std 830-1998, superseded by ISO/IEC/IEEE 29148:2018) | Document structure and the format of features in Section 3 |
| Stakeholder prototypes in this repository (ranked prospect dashboard, company profile workspace, buying-signal inbox) | Interface ideas for Section 5.1 (2.8.6) |
| Web Content Accessibility Guidelines (WCAG) 2.1, W3C | Accessibility target in NFR22 |
| RFC 8446 (TLS 1.3) and RFC 5246 (TLS 1.2), IETF | Encryption in transit in NFR14 |
| RFC 9309 (Robots Exclusion Protocol), IETF, and each site's terms of use | Deciding which public sites automated research may use (3.7.3, FREQ23.6) |

<div style="page-break-after: always;"></div>

## Appendix B. Requirement Traceability

FREQ numbers follow the order of the features in Section 3, so they do not match REQ numbers. This table lists every requirement with the system, the feature that implements it, and the FREQs inside that feature.

| REQ | System | Feature | FREQs |
| --- | --- | --- | --- |
| REQ1 | SYS1 | 3.1.1 Accept Target Company Spreadsheet | FREQ1.1 to FREQ1.4 |
| REQ2 | SYS1 | 3.1.2 Validate Input Data | FREQ2.1 to FREQ2.9 |
| REQ3 | SYS1 | 3.1.3 Manage Fit/Capability Categories | FREQ3.1 to FREQ3.5 |
| REQ4 | SYS4 | 3.4.1 Generate Prioritized Company List | FREQ13.1 to FREQ13.4 |
| REQ5 | SYS4 | 3.4.2 Filter and Re-rank Companies | FREQ14.1 to FREQ14.4 |
| REQ6 | SYS4 | 3.4.3 Explain Company Rankings | FREQ15.1 to FREQ15.4 |
| REQ7 | SYS2 | 3.2.1 Identify Target Roles | FREQ4.1 to FREQ4.4 |
| REQ8 | SYS2 | 3.2.2 Associate Roles with Departments and Facilities | FREQ5.1 to FREQ5.4 |
| REQ9 | SYS2 | 3.2.3 Identify and Verify Named Contacts | FREQ6.1 to FREQ6.5 |
| REQ10 | SYS2 | 3.2.4 Distinguish NMSDC Entry-Point Contacts | FREQ7.1 to FREQ7.4 |
| REQ11 | SYS3 | 3.3.1 Identify Buying Triggers | FREQ8.1 to FREQ8.5 |
| REQ12 | SYS3 | 3.3.2 Explain Trigger Opportunities | FREQ9.1 to FREQ9.4 |
| REQ13 | SYS5 | 3.5.1 Classify Company Opportunities | FREQ17.1 to FREQ17.3 |
| REQ14 | SYS5 | 3.5.2 Recommend Outreach Next Steps | FREQ18.1 to FREQ18.3 |
| REQ15 | SYS6 | 3.6.1 Generate Company Profiles | FREQ19.1 to FREQ19.4 |
| REQ16 | SYS6 | 3.6.2 Export Lists and Profiles | FREQ20.1 to FREQ20.4 |
| REQ17 | SYS7 | 3.7.1 Cite Sources for All Facts | FREQ21.1 to FREQ21.7 |
| REQ18 | SYS7 | 3.7.2 Report Missing Contacts and Triggers | FREQ22.1 to FREQ22.6 |
| REQ19 | SYS7 | 3.7.3 Restrict Information Sources | FREQ23.1 to FREQ23.6 |
| REQ20 | SYS3 | 3.3.3 Score Trigger Recency and Strength | FREQ10.1 to FREQ10.5 |
| REQ21 | SYS3 | 3.3.4 Provide Trigger Evidence | FREQ11.1 to FREQ11.4 |
| REQ22 | SYS4 | 3.4.4 Incorporate Buying Triggers into Fit Scoring | FREQ16.1 to FREQ16.4 |
| None (proposed) | SYS3 | 3.3.5 Run and Refresh Research | FREQ12.1 to FREQ12.4. Supports REQ7, REQ9, and REQ11 |

Nonfunctional requirements (NFR1 to NFR35) are in Section 6 and are not listed here.

<div style="page-break-after: always;"></div>

## Appendix C. Verification and Testing Strategy

This appendix describes how the team will verify the requirements in Sections 3 and 6. The Software Test Plan will contain individual test cases, procedures, and results. The team will use Appendix B to connect each functional test to the customer requirement it supports.

### C.1 Testing Levels
| Level | Scope | Example |
| --- | --- | --- |
| Unit | Test one rule at a time with known inputs and expected outputs | Verify the recency score for an event exactly 7 days old |
| Integration | Check the data passed between systems | Follow a trigger from SYS3 into the SYS4 ranking and verify that its citation remains available in the SYS6 profile through SYS7 |
| System | Exercise a complete workflow across the application | Import a spreadsheet, run research, filter the ranked list, and compare the export with the selected results |
| User acceptance | Ask representative users to complete tasks from their normal workflow | Have a sales representative select a company, explain its ranking, and locate the evidence supporting an outreach recommendation |

### C.2 Testing Techniques
- **Boundary testing.** Test values immediately below, at, and above each cutoff. For the current 30-day trigger window, check events aged 29, 30, and 31 days. Only the first two should contribute to scoring.
- **Negative testing.** Supply missing fields, invalid scores, and unavailable sources. Check that the system distinguishes an unsuccessful search from a completed search that found no results.
- **Recovery testing.** Interrupt an import or research run in a test environment. Compare saved records before and after the interruption to detect partial updates or lost results.
- **Regression testing.** After a change, repeat the affected tests and any downstream tests that use the changed data. For example, a scoring change requires checking rankings, explanations, and exports.
- **Performance testing.** Use the workload in Section 6.1. Record the operation, elapsed time, and outcome for each request. Report the percentage meeting the time limit separately for each operation.

### C.3 Test Data Requirements
Use synthetic company records and saved source examples for repeatable tests. Include companies with zero fit, unscored capabilities, conflicting contact information, expired triggers, and missing facility data. Keep a small dataset with independently calculated expected rankings and a separate 500-company dataset for performance testing.

Record the dataset version, scoring settings, and calculation date with each run. Use a fixed calculation date when comparing results across runs. For the factual accuracy audit in NFR9, compare sampled research results with their actual cited sources and record the reason for each discrepancy.

### C.4 Defect Classification
Assign severity according to the impact on the user. Record the affected requirement, steps to reproduce, expected and actual results, and supporting evidence.

| Severity | Impact | Example |
| --- | --- | --- |
| Critical | Data is lost or exposed to an unauthorized user | A failed import deletes previously saved companies |
| High | A core task is blocked or produces a materially incorrect result | An expired trigger changes a company's priority score |
| Medium | A task is impaired but a reliable workaround exists | A filter must be reapplied after returning from a profile |
| Low | Presentation is affected without changing the result or preventing a task | A column heading contains a spelling error |

### C.5 Test Completion Criteria
For each release, the team will review the following items before reporting test completion.

- Every in-scope FREQ and NFR has a documented test case or verification method.
- Each planned check has a recorded outcome. Blocked or unexecuted checks are listed separately with the reason and are excluded from the pass count.
- Corrected defects have been retested, and the results of affected regression tests are recorded.
- The test summary lists unresolved defects by severity, identifies affected requirements, and flags any acceptance criteria still awaiting confirmation under Section 7.

The team will report any remaining gaps to the release decision makers. A proposed threshold, such as the accuracy target in NFR9, remains provisional until confirmed.