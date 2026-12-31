// MANUAL EDIT: projects and areas. To add a project, copy one {...} block in P and give it a new id.
// Optional fields: lessons:["..."], slides:"assets/slides/name.pdf", docs:true (documentation notice), feat:1.
const AREAS={
 grc:{name:"Governance, Risk & Compliance",short:"GRC",ac:"var(--c)",intro:"Understanding security beyond technology: identifying risks, evaluating controls, and strengthening information security governance.",topics:["Risk assessment","Risk treatment","Security policies"],planned:["Risk register","ISO/IEC 27001","NCA ECC","NCA CCC","Compliance mapping"]},
 ops:{name:"Security Operations & Blue Team",short:"Security Operations",ac:"var(--a)",intro:"Monitoring endpoints, investigating suspicious activity, and understanding how security telemetry supports incident investigation.",topics:["Endpoint monitoring","Forensic artifact collection","Incident investigation","Linux","Lab deployment"]},
 mal:{name:"Malware Analysis & Threat Intelligence",short:"Malware Analysis",ac:"var(--b)",intro:"Investigating malicious behavior through static analysis, dynamic analysis, network inspection, and security research.",topics:["Static analysis","Dynamic analysis","Network traffic analysis","Sandbox analysis"]},
 dev:{name:"Security Development & Research",short:"Development & Research",ac:"#F59E0B",intro:"Combining software development, automation, analytical methods, and security research to explore cybersecurity challenges.",topics:["Python","JavaScript","Automation","Application privacy","Machine learning"]}};
const P=[
{id:"winprivacy",cats:"dev",slides:"assets/slides/WinPrivacy_presentation.pdf",t:"WinPrivacy",a:"dev",type:"Team senior capstone",label:"Collaborative Project",status:"Completed",feat:1,
 d:"Privacy and risk analysis of Microsoft Store apps before installation.",
 problem:"Many people accept app permissions without knowing what access they give.",
 goals:["Analyze declared permissions and imported APIs","Compare each app with similar apps","Present results in an accessible interface"],
 over:"The team's total is 1,135 applications downloaded and manually analyzed. The backend pipeline can also process newly searched apps and add them when processing succeeds.",
 mine:["Backend: Python development and analysis request processing","Package retrieval and processing, permission and API extraction","Privacy scoring integration and database operations","Frontend, on my own: app.js, jobTracker.js and searchpatch.js","Frontend, with two students: index.html (with its CSS) and search.js"],
 team:["Manual collection and analysis of the dataset was a team effort."],
 tools:["Python","JavaScript","HTML","CSS","Supabase (PostgreSQL)","rapidfuzz","pefile","winget","Gemini API"],
 flow:["App search","Job queue","Package retrieval","Permission and API extraction","Category assignment","Peer comparison","Result"],
 results:["A working analysis pipeline connected to a web interface.","Dataset of 1,135 applications."],
 concl:"A high score marks an app for closer review. It is not evidence of malicious behavior.",
 skills:["Python development","JavaScript","Database operations","Static application analysis"],
 limits:["Scores depend on the number of similar apps in a category.","API indicators suggest behavior but do not confirm it.","The live pipeline runs on a local machine. Future work includes dynamic analysis."]},


 {id:"velociraptor",slides:"assets/slides/endpoint visibility 2025.pdf", cats:"ops",docs:true,t:"Velociraptor Endpoint Visibility",a:"ops",type:"Individual academic project",label:"Practical Lab",status:"Completed",feat:1,
 d:"A server and two Linux clients, used to investigate a simulated intrusion.",
 problem:"Defenders need to see what is happening on endpoints to investigate suspicious activity.",
 goals:["Build a working Velociraptor server with two clients","Collect endpoint artifacts","Investigate a controlled reverse shell"],
 mine:["I implemented the whole project: configured the server and clients, established communication, collected artifacts and ran the isolated detection and investigation exercise."],
 tools:["Velociraptor 0.74.1","Kali Linux","VirtualBox","ncat"],
 flow:["Deploy server","Enroll two clients","Collect system, user, process and service data","Run controlled reverse shell","Search files and processes"],
 results:["Both clients reported to the server.","A file hunt found the planted test file, and the process list showed ncat.","Linux.Sys.Services replaced a startup artifact missing from this version."],
 concl:"File and process evidence together give a clearer picture of activity on an endpoint.",
 skills:["Endpoint monitoring","Artifact collection","Incident investigation","Linux and lab networking"],
 limits:["The test file and tool were known in advance, so this does not show detection of an unknown attack.","Alerting and response actions were not tested."],
 refs:[["Velociraptor documentation","https://docs.velociraptor.app"]]},


 {id:"malware",cats:"mal net",slides:"assets/slides/Automated_malware_analysis_FinalPresentation.pdf",t:"Automated Malware Analysis",a:"mal",type:"Collaborative academic project",label:"Collaborative Project",status:"Completed",feat:1,
 d:"Sandbox, static, dynamic and network analysis of malware behavior.",
 problem:"Understanding what a suspicious file does requires evidence from its code, its execution and its network activity.",
 goals:["Analyze a sample with online sandboxes and analysis tools","Map observed behavior to MITRE ATT&CK"],
 over:"One sample documented in this project was from the Agent Tesla malware family.",
 mine:["Network traffic analysis with Wireshark","Prepared REMnux and used FakeDNS and INetSim to simulate the destinations the sample tried to reach","Strings and code analysis with Ghidra","Worked with dnSpy, Detect It Easy and PEStudio","Analyzed some registry behavior"],
 team:["The wider analysis, including sandbox work and the final ATT&CK mapping, is presented as a team result."],
 tools:["Wireshark","REMnux","FakeDNS","INetSim","Ghidra","dnSpy","Detect It Easy","PEStudio"],
 flow:["Sample acquisition","Static analysis","Controlled dynamic analysis","Network investigation","Behavior analysis","Findings"],
 results:["Team findings: a payload hidden in an image resource and loaded in memory, process injection, credential collection and exfiltration by email."],
 table:[["Hidden payload","T1027.003 Steganography"],["Injection into a process","T1055 Process Injection"],["Windows Defender exclusion","T1685 Disable or Modify Tools"],["Browser credentials","T1555.003"],["Credentials in files","T1552.001"],["Email exfiltration","T1071.003 Mail Protocols"]],
 concl:"Code review exposed a payload that basic file inspection could miss. Some registry changes can also come from normal Windows networking, so they do not alone prove intent.",
 skills:["Network traffic analysis","Analysis lab preparation","Static and code analysis","Registry behavior review"],
 limits:["Findings describe the analyzed sample, not every malware variant.","Some indicators came from sandbox reports. No samples or live indicators are published."],
 refs:[["MITRE ATT&CK","https://attack.mitre.org"]]},
{id:"chatter",cats:"grc",docs:true,t:"Chatter: Information Security Management",a:"grc",type:"Three-member academic project",label:"Collaborative Project",status:"Completed",feat:1,
 d:"Risk assessment and security policies for a fictional social platform.",
 problem:"A small platform handling personal and payment data needs to know which risks to treat first.",
 goals:["Identify assets, vulnerabilities and threats","Score and treat risks","Draft security policies"],
 mine:["I worked with my two teammates across all six tasks, discussing and completing them together."],
 tools:["5×5 likelihood and impact matrix"],
 flow:["Assets and lessons from public incidents","Vulnerabilities and threats","Risk analysis","Risk treatment","Two policies","Advisory recommendation"],
 results:["Laptop data loss and theft of bank details were rated highest.","Treatments used mitigation, transfer, acceptance and avoidance.","Policies covered device accountability and data protection."],
 concl:"Controls were recommended, not implemented.",
 skills:["Risk assessment","Risk treatment","Security policy development"],
 limits:["Scenario-based, with judgment-based scores and no control testing."]},
{id:"training",cats:"res",docs:true,t:"Research-Based Summer Training in Machine Learning for Cybersecurity",a:"dev",type:"Summer training",label:"Academic Research",status:"Completed",
 d:"Data labeling, peer review and classifier evaluation.",
 mine:["Manually labeled Twitter/X account batches","Reviewed two trainees' labeling","Resolved labeling mismatches with a supervisor-provided Python script and manual verification","Took part in feature engineering and preprocessing","Trained and evaluated seven machine learning classifiers, comparing accuracy, precision, recall and F1-score"],
 team:["The mismatch-detection script was supplied; I did not write it."],
 tools:["Python","scikit-learn"],
 flow:["Labeling","Peer review","Preprocessing","Feature extraction","Training","Evaluation"],
 skills:["Data quality review","Feature preprocessing","Model training and evaluation"],
 limits:["Research results, data and materials are not published."]},
{id:"helk",cats:"ops",docs:true,t:"HELK Threat Hunting Environment",a:"ops",type:"Practical lab",label:"Practical Lab",status:"Practical Lab",
 d:"Deployment of the open-source HELK environment in a virtual machine.",
 mine:["I deployed the HELK environment in my own VirtualBox virtual machine."],
 tools:["HELK","VirtualBox"],flow:["Prepare the virtual machine","Deploy HELK"],
 skills:["Virtualized security lab deployment"],
 limits:["This case study covers deployment only, not detection or alerting."],
 refs:[["HELK project on GitHub","https://github.com/Cyb3rWard0g/HELK"]]},
{id:"nexacart",cats:"grc",t:"NexaCart: GRC Assessment & Compliance",a:"grc",type:"Independent simulated consulting project",label:"In Progress",status:"In Progress",
 d:"A simulated GRC engagement for a fictional Saudi e-commerce company.",
 over:"An independently initiated simulation, not a client engagement. No results or compliance status are claimed yet.",
 // MANUAL EDIT: NexaCart objectives. The progress bar is calculated from "done".
 // Finished one: change done:false to done:true. New one: copy a line.
 // Supporting file: add it to the repository, then list it, e.g.
 //   files:[{label:"Risk register",url:"assets/evidence/risk-register.pdf"}]
 objectives:[
  {text:"Asset identification, risk assessment and risk register",done:false,files:[]},
  {text:"Risk treatment recommendations",done:false,files:[]},
  {text:"Password and access control policies",done:false,files:[]},
  {text:"ISO/IEC 27001 control mapping",done:false,files:[]},
  {text:"NCA ECC and CCC gap assessment",done:false,files:[]},
  {text:"Dashboard and reporting",done:false,files:[]}
 ]}
];

// MANUAL EDIT: NexaCart dashboard. Replace null with approved numbers, e.g. {"Risks by severity":{"High":0}}
const NEXA=null;

// MANUAL EDIT: Write-ups. Add one object per published article, between the brackets:
// {title:"...", platform:"TryHackMe", category:"...", date:"YYYY-MM-DD", description:"...", url:"https://..."},
// platform must be exactly "TryHackMe" or "PicoCTF".
const WRITEUPS=[
];
