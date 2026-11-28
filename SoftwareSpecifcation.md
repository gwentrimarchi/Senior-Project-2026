Last Change: Nov 25, 2026

- First pass for the specification: the user classes, the requirements grouped into systems with IDs, and how those systems interact.

# FootInTheDoor
## Software Requirements Specification

**Version:** 0.1  
**Prepared By:** Derrick Borden, Henry Hammer, Eric Makosch, Prashastha Nirwan, Arslan Sanabayev, & Gwen Trimarchi

28-11-2026 

<div style="page-break-after: always;"></div>

### Table of Contents  
**1. Introduction** ........................................................................................................ 1  
&emsp;1.1 Purpose .............................................................................................................. 1  
&emsp;1.2 Document Conventions ................................................................................................. 1  
&emsp;1.3 Project Scope .................................................................................................. 1  
&emsp;1.4 Intended Audience .................................................................................................. 1  
**2. Overall Description** ............................................................................................. 3  
&emsp;2.1 Product Perspective ............................................................................................. 3  
&emsp;2.2 Product Features ............................................................................................... 3  
&emsp;2.3 User Classes ......................................................................... 4  
&emsp;&emsp;2.3.1 Physical Actors .............. 1  
&emsp;&emsp;2.3.2 System Actors .............. 1  
&emsp;2.4 System IDs ........................................................................................ 5  
&emsp;2.5 Requirement IDs ............................................................................ 5  
&emsp;2.6 External System Actors ............................................................................ 5  
&emsp;2.7 Interactions Between Systems ............................................................................ 5  
&emsp;2.8 Design Implementation ............................................................................ 5  
&emsp;&emsp;2.8.1 Application Architecture .......... 2  
&emsp;&emsp;2.8.2 Technology Stack (Proposed)  
&emsp;&emsp;2.8.3 Data & Information Restrictions ............................................................................ 5  
&emsp;&emsp;2.8.4 Input & Output Constraints ............................................................................ 5    
&emsp;&emsp;2.8.5 User Interface Constraints ............................................................................ 5   
&emsp;&emsp;2.8.6 Existing Prototype Limitations ............................................................................ 5  
&emsp;2.9 Assumptions & Dependencies ............................................................................ 5  
&emsp;&emsp;2.9.1 Assumptions ............................................................................ 5  
&emsp;&emsp;2.9.2 Dependencies ............................................................................ 5  
**3. System Features and Requirements** .................................................................. 6  
&emsp;3.1 System 1: Input & Configuration .......................................................................... 6  
&emsp;&emsp;3.1.1 System Feature 1: Accept Target Company Spreadsheet ............................................. 6  
&emsp;&emsp;3.1.2 System Feature 2: Validate Input Data .......................................................................... 6  
&emsp;&emsp;3.1.3 System Feature 3: Manage Fit/Capability Categories ................................................... 7  
&emsp;3.2 System 2: Contacts and Roles .................................................................................. 7  
&emsp;&emsp;3.2.1 System Feature 1: Identify Target Roles ....................................................................... 7  
&emsp;&emsp;3.2.2 System Feature 2: Associate Roles with Departments and Facilities ............................ 7  
&emsp;&emsp;3.2.3 System Feature 3: Identify and Verify Named Contacts ............................................... 8  
&emsp;&emsp;3.2.4 System Feature 4: Distinguish NMSDC Entry-Point Contacts .................................... 8  
&emsp;3.3 System 3: Buying Triggers ....................................................................................... 8  
&emsp;&emsp;3.3.1 System Feature 1: Identify Buying Triggers ............................................................... 8  
&emsp;&emsp;3.3.2 System Feature 2: Explain Trigger Opportunities ...................................................... 9  
&emsp;&emsp;3.3.3 System Feature 3: Score Trigger Recency and Strength ............................................ 9  
&emsp;&emsp;3.3.4 System Feature 4: Provide Trigger Evidence ............................................................. 9  
&emsp;3.4 System 4: Scoring and Prioritization ....................................................................... 10  
&emsp;&emsp;3.4.1 System Feature 1: Generate Prioritized Company List ................................................ 10  
&emsp;&emsp;3.4.2 System Feature 2: Filter and Re-rank Companies ....................................................... 10  
&emsp;&emsp;3.4.3 System Feature 3: Explain Company Rankings .......................................................... 10  
&emsp;&emsp;3.4.4 System Feature 4: Incorporate Buying Triggers into Fit Scoring ............................... 11  
&emsp;3.5 System 5: Opportunity and Outreach ...................................................................... 11  
&emsp;&emsp;3.5.1 System Feature 1: Classify Company Opportunities ................................................ 11  
&emsp;&emsp;3.5.2 System Feature 2: Recommend Outreach Next Steps ............................................... 12  
&emsp;3.6 System 6: Profiles and Export ................................................................................ 12  
&emsp;&emsp;3.6.1 System Feature 1: Generate Company Profiles ........................................................ 12  
&emsp;&emsp;3.6.2 System Feature 2: Export Lists and Profiles ............................................................. 12  
&emsp;3.7 System 7: Evidence and Data Integrity .................................................................. 13  
&emsp;&emsp;3.7.1 System Feature 1: Cite Sources for All Facts ........................................................... 13  
&emsp;&emsp;3.7.2 System Feature 2: Report Missing Contacts and Triggers ......................................... 13  
&emsp;&emsp;3.7.3 System Feature 3: Restrict Information Sources ....................................................... 13  
**4. System Interactions** ............................................................................................  
&emsp;4.1 System Interaction Overview .............................................................................. 14  
&emsp;4.2 Data Flow Between Systems ................................................................................ 14  
&emsp;4.3 External Information Sources .............................................................................. 15  
&emsp;4.4 User-System Interactions .................................................................................... 15  
**5. External Interface Requirements** ...................................................................... 16  
&emsp;5.1 User Interfaces ..................................................................................................... 16  
&emsp;5.2 Spreadsheet Input Interface ................................................................................. 16  
&emsp;5.3 Export Interfaces .................................................................................................. 17  
&emsp;5.4 Public Information Sources .................................................................................. 17  
**6. Other Nonfunctional Requirements** .................................................................. 18  
&emsp;6.1 Performance Requirements .................................................................................. 18  
&emsp;6.2 Data Accuracy and Reliability ............................................................................. 18  
&emsp;6.3 Security and Privacy Requirements .................................................................... 18  
&emsp;6.4 Usability Requirements ....................................................................................... 19  
&emsp;6.5 Maintainability and Scalability ............................................................................ 19  
**7. Open Technical Discussions** .................................................................. 18  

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

| Class | Who | Main goals | Systems they use | Technical level |
| --- | --- | --- | --- | --- |
| Sales Representative ("sales rep") | Primary user. Jared's sales teams at Sanbor, and equivalent teams at other NMSDC companies | Decide which companies to contact first, who to contact, and why now. Re-rank by capability. Export results for outreach | SYS4, SYS6 | Works in spreadsheets and email, assumed to not be a developer |
| Marketing Analyst *(proposed role, ask Curt and Jared if this would be useful)* | Prepares and maintains the data the tool runs on, such as Jared's marketing team, | Load the target company spreadsheet, fix flagged rows, keep capability categories current, check why companies ranked as they did | SYS1, SYS4 | Works in spreadsheets, assumed to not be a developer |

Question, should Curt/NMSDC admin have a "role"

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

>SYS7 applies inside SYS2, SYS3, SYS5, and SYS6 (REQ17 to REQ19).
### 2.8 Design Implementation Constraints
FootInTheDoor will be developed as a web application. Users will interact with the system through a web browser, while the frontend communicates with a backend responsible for processing requests and managing access to stored data.

The following constraints and technical considerations influence the design and implementation of the application.

#### 2.8.1 Application Architecture
- The frontend will provide the user interface through which users interact with the application.
- The backend will handle application logic, process requests, and manage access to stored information.
The frontend and backend will communicate through a web API.
- The application will require a database or equivalent persistent storage solution to maintain company information, contacts, buying triggers, scores, and supporting source references.

#### 2.8.2 Technology Stack (Proposed)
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
The repository contains three stakeholder prototypes: a ranked prospect dashboard, a company profile workspace, and a buying-signal inbox.  
These prototypes were developed using HTML, CSS, and JavaScript and demonstrate possible user workflows and interface layouts.  
The prototypes use placeholder data and do not currently provide a persistent database or backend. They will serve as references for the final React and TypeScript frontend rather than as the completed implementation of the application.  
The final interface and functionality will be informed by team and stakeholder feedback.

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
#### 3.1.1 System Feature 1: Accept Target Company Spreadsheet
#### 3.1.2 System Feature 2: Validate Input Data 
#### 3.1.3 System Feature 3: Manage Fit/Capability Categories


### 3.2 System 2: Contacts & Roles
#### 3.2.1 System Feature 1: Identify Target Roles 
#### 3.2.2 System Feature 2: Associate Roles with Departments and Facilities 
#### 3.2.3 System Feature 3: Identify and Verify Named Contacts 
#### 3.2.4 System Feature 4: Distinguish NMSDC Entry-Point Contacts


### 3.3 System 3: Buying Triggers
#### 3.3.1 System Feature 1: Identify Buying Triggers 
#### 3.3.2 System Feature 2: Explain Trigger Opportunities 
#### 3.3.3 System Feature 3: Score Trigger Recency and Strength 
#### 3.3.4 System Feature 4: Provide Trigger Evidence 


### 3.4 System 4: Scoring & Prioritization
#### 3.4.1 System Feature 1: Generate Prioritized Company List 
#### 3.4.2 System Feature 2: Filter and Re-rank Companies 
#### 3.4.3 System Feature 3: Explain Company Rankings 
#### 3.4.4 System Feature 4: Incorporate Buying Triggers into Fit Scoring 


### 3.5 System 5: Opportunity & Outreach
#### 3.5.1 System Feature 1: Classify Company Opportunities
#### 3.5.2 System Feature 2: Recommend Outreach Next Steps

<div style="page-break-after: always;"></div>

### 3.6 System 6: Profiles & Export
#### 3.6.1 System Feature 1: Generate Company Profiles (REQ15)
##### Description and Priority
The user views a profile that brings together the available information about a target company, including fit, contacts, buying triggers, opportunity classification, and a recommended next step.  

**Priority:** Must

##### Stimulus/Response Sequence
**Precondition:** The target company exists in the system.

1. The user selects a company from the target list.
2. The system displays the company's profile and available information.
3. The user selects a source reference.
4. The system displays or opens the associated source information.

**Postcondition:** The user can review the company's information and supporting evidence.

**Abnormal paths:**
- If the profile cannot be loaded, the system displays an error message.
- If a contact or buying trigger has not been found, the profile indicates that no contact or trigger was found, as required by REQ18.

##### Functional Requirements
- **REQ15:** The system shall present one profile per company that combines fit, target roles and contacts, buying triggers, opportunity classification, and a recommended next step.
- The system shall display source references for profile information in accordance with REQ17.
- The system shall distinguish the NMSDC entry-point contact from newly identified contacts in accordance with REQ10.

**Open questions:** Which profile fields are required for the initial release? How should the interface distinguish research pending from research completed with no finding?
#### 3.6.2 System Feature 2: Export Lists and Profiles (REQ16)
##### Description and Priority
The user exports the target company list or company information for use outside the application.

**Priority:** Must

##### Stimulus/Response Sequence
**Precondition:** Company information is available to export.

1. The user selects an export action.
2. The system prepares an export containing the applicable company information.
3. The system provides the export file to the user.

**Postcondition:** The user has an export file for use outside the application.

**Abnormal path:** If the export cannot be completed, the system informs the user that the export failed.

##### Functional Requirements
- **REQ16:** The system shall allow the output list and company profiles to be exported to a spreadsheet or document.
- The team shall define which fields and source references are included in each export.

**Open questions:** Does export apply to the filtered list, an individual profile, or both? Are CSV and PDF both required? How should missing and unverified information appear?


### 3.7 System 7: Evidence & Data Integrity
#### 3.7.1 System Feature: Cite Sources for All Facts 
#### 3.7.2 System Feature: Report Missing Contacts and Triggers
#### 3.7.3 System Feature: Restrict Information Sources 

<div style="page-break-after: always;"></div>

### 4. System Interactions
 
<div style="page-break-after: always;"></div>

### 5. External Interface Requirements

<div style="page-break-after: always;"></div>

### 6. Other Nonfunctional Requirements

<div style="page-break-after: always;"></div>

### 7. Open Technical Decisions

The team will select the database, hosting environment, testing tools,
and any research or AI services during system design. The frontend and
backend developers will also define the data exchanged through the API,
including how company profiles, validation errors, and source references
are represented.
