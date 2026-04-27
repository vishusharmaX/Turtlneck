const today = new Date();
const daysAgo = (days) => {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date.toISOString();
};

export const demoVulnerabilities = [
  {
    _id: "demo-1",
    cveID: "CVE-2024-3094",
    vendorProject: "XZ Utils",
    product: "liblzma",
    vulnerabilityName: "XZ Utils Backdoor Vulnerability",
    dateAdded: daysAgo(9),
    dueDate: daysAgo(-12),
    shortDescription: "Malicious code was discovered in upstream XZ Utils releases.",
    requiredAction: "Apply vendor mitigations or remove affected versions.",
    knownRansomwareCampaignUse: "Unknown",
    notes: "Demo entry for local preview.",
    cwes: ["CWE-506"]
  },
  {
    _id: "demo-2",
    cveID: "CVE-2023-34362",
    vendorProject: "Progress",
    product: "MOVEit Transfer",
    vulnerabilityName: "MOVEit Transfer SQL Injection Vulnerability",
    dateAdded: daysAgo(18),
    dueDate: daysAgo(2),
    shortDescription: "SQL injection vulnerability in MOVEit Transfer could allow unauthorized access.",
    requiredAction: "Apply updates according to vendor instructions.",
    knownRansomwareCampaignUse: "Known",
    notes: "Used by extortion campaigns in the wild.",
    cwes: ["CWE-89"]
  },
  {
    _id: "demo-3",
    cveID: "CVE-2021-44228",
    vendorProject: "Apache",
    product: "Log4j",
    vulnerabilityName: "Apache Log4j Remote Code Execution Vulnerability",
    dateAdded: daysAgo(420),
    dueDate: daysAgo(392),
    shortDescription: "Remote code execution vulnerability in Apache Log4j.",
    requiredAction: "Upgrade to a fixed version.",
    knownRansomwareCampaignUse: "Known",
    notes: "Widely exploited vulnerability.",
    cwes: ["CWE-20", "CWE-502"]
  },
  {
    _id: "demo-4",
    cveID: "CVE-2023-3519",
    vendorProject: "Citrix",
    product: "NetScaler ADC and Gateway",
    vulnerabilityName: "Citrix NetScaler Remote Code Execution Vulnerability",
    dateAdded: daysAgo(145),
    dueDate: daysAgo(124),
    shortDescription: "Unauthenticated remote code execution in exposed appliances.",
    requiredAction: "Apply vendor updates.",
    knownRansomwareCampaignUse: "Unknown",
    notes: "Commonly found on internet-facing systems.",
    cwes: ["CWE-787"]
  },
  {
    _id: "demo-5",
    cveID: "CVE-2022-26134",
    vendorProject: "Atlassian",
    product: "Confluence Server and Data Center",
    vulnerabilityName: "Atlassian Confluence OGNL Injection Vulnerability",
    dateAdded: daysAgo(575),
    dueDate: daysAgo(554),
    shortDescription: "OGNL injection vulnerability could allow remote code execution.",
    requiredAction: "Upgrade to a fixed version.",
    knownRansomwareCampaignUse: "Known",
    notes: "Frequently targeted after public disclosure.",
    cwes: ["CWE-917"]
  },
  {
    _id: "demo-6",
    cveID: "CVE-2020-1472",
    vendorProject: "Microsoft",
    product: "Netlogon",
    vulnerabilityName: "Microsoft Netlogon Elevation of Privilege Vulnerability",
    dateAdded: daysAgo(810),
    dueDate: daysAgo(789),
    shortDescription: "Elevation of privilege vulnerability in Netlogon.",
    requiredAction: "Apply Microsoft security updates.",
    knownRansomwareCampaignUse: "Known",
    notes: "Also known as Zerologon.",
    cwes: ["CWE-287"]
  },
  {
    _id: "demo-7",
    cveID: "CVE-2023-23397",
    vendorProject: "Microsoft",
    product: "Outlook",
    vulnerabilityName: "Microsoft Outlook Elevation of Privilege Vulnerability",
    dateAdded: daysAgo(236),
    dueDate: daysAgo(215),
    shortDescription: "A crafted message could leak credentials from Outlook clients.",
    requiredAction: "Apply updates and review exposed credentials.",
    knownRansomwareCampaignUse: "Unknown",
    notes: "Credential theft risk.",
    cwes: ["CWE-200"]
  },
  {
    _id: "demo-8",
    cveID: "CVE-2022-22965",
    vendorProject: "VMware",
    product: "Spring Framework",
    vulnerabilityName: "Spring Framework Remote Code Execution Vulnerability",
    dateAdded: daysAgo(640),
    dueDate: daysAgo(619),
    shortDescription: "Remote code execution vulnerability affecting Spring applications.",
    requiredAction: "Upgrade affected Spring Framework versions.",
    knownRansomwareCampaignUse: "Unknown",
    notes: "Known as Spring4Shell.",
    cwes: ["CWE-94"]
  },
  {
    _id: "demo-9",
    cveID: "CVE-2024-21887",
    vendorProject: "Ivanti",
    product: "Connect Secure",
    vulnerabilityName: "Ivanti Connect Secure Command Injection Vulnerability",
    dateAdded: daysAgo(54),
    dueDate: daysAgo(33),
    shortDescription: "Command injection vulnerability in Ivanti gateway products.",
    requiredAction: "Apply mitigations and updates.",
    knownRansomwareCampaignUse: "Unknown",
    notes: "Observed exploitation against edge devices.",
    cwes: ["CWE-77"]
  },
  {
    _id: "demo-10",
    cveID: "CVE-2023-20198",
    vendorProject: "Cisco",
    product: "IOS XE",
    vulnerabilityName: "Cisco IOS XE Web UI Privilege Escalation Vulnerability",
    dateAdded: daysAgo(96),
    dueDate: daysAgo(75),
    shortDescription: "Privilege escalation vulnerability in Cisco IOS XE web UI.",
    requiredAction: "Disable exposed web UI or apply updates.",
    knownRansomwareCampaignUse: "Unknown",
    notes: "Impacts exposed network infrastructure.",
    cwes: ["CWE-269"]
  },
  {
    _id: "demo-11",
    cveID: "CVE-2019-19781",
    vendorProject: "Citrix",
    product: "ADC and Gateway",
    vulnerabilityName: "Citrix ADC Path Traversal Vulnerability",
    dateAdded: daysAgo(1100),
    dueDate: daysAgo(1079),
    shortDescription: "Path traversal vulnerability could allow arbitrary code execution.",
    requiredAction: "Apply vendor updates.",
    knownRansomwareCampaignUse: "Known",
    notes: "Historically used by multiple threat actors.",
    cwes: ["CWE-22"]
  },
  {
    _id: "demo-12",
    cveID: "CVE-2024-3400",
    vendorProject: "Palo Alto Networks",
    product: "PAN-OS",
    vulnerabilityName: "PAN-OS GlobalProtect Command Injection Vulnerability",
    dateAdded: daysAgo(6),
    dueDate: daysAgo(-15),
    shortDescription: "Command injection vulnerability in GlobalProtect gateways.",
    requiredAction: "Apply vendor hotfixes and review indicators of compromise.",
    knownRansomwareCampaignUse: "Unknown",
    notes: "High-priority edge security appliance vulnerability.",
    cwes: ["CWE-77"]
  }
];

export const isEmptyStats = (stats) => !stats || Number(stats.totalCount || 0) === 0;
