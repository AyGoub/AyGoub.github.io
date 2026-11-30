// Single source for the certifications section and the terminal `certs` command.
// Dates are ISO months (YYYY-MM), newest first. `credential` is a file in /public.
export interface Certification {
  id: number
  name: string
  issuer: string
  status: 'completed' | 'in_progress' | 'planned'
  date: string
  credential?: string
  skills: string[]
}

export const certifications: Certification[] = [
  {
    id: 1,
    name: 'Saviynt PAM Level 200',
    issuer: 'Saviynt',
    status: 'completed',
    date: '2026-11',
    credential: '/certifications/Saviynt-PAM-Level-200.pdf',
    skills: ['PAM', 'IAM'],
  },
  {
    id: 2,
    name: 'Saviynt PAM Level 100',
    issuer: 'Saviynt',
    status: 'completed',
    date: '2026-11',
    credential: '/certifications/Saviynt-PAM-Level-100.pdf',
    skills: ['PAM', 'IAM'],
  },
  {
    id: 3,
    name: 'CyberArk Vendor PAM (Remote Access) Administration',
    issuer: 'CyberArk',
    status: 'completed',
    date: '2026-11',
    credential: '/certifications/CyberArk-Vendor-PAM.pdf',
    skills: ['PAM', 'Remote Access'],
  },
  {
    id: 4,
    name: 'CyberArk PAM Administration for Partners',
    issuer: 'CyberArk',
    status: 'completed',
    date: '2026-11',
    credential: '/certifications/CyberArk-PAM-Administration.pdf',
    skills: ['PAM', 'IAM', 'Administration'],
  },
  {
    id: 5,
    name: 'CyberArk PAM Install and Configure for Partners',
    issuer: 'CyberArk',
    status: 'completed',
    date: '2026-10',
    credential: '/certifications/CyberArk-PAM-Install-Configure.pdf',
    skills: ['PAM', 'Deployment'],
  },
  {
    id: 6,
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    status: 'completed',
    date: '2026-08',
    credential: '/certifications/Cisco-Introduction-to-Cybersecurity.pdf',
    skills: ['Security Fundamentals', 'Networking'],
  },
  {
    id: 7,
    name: 'TryHackMe – Advent of Cyber 2025',
    issuer: 'TryHackMe',
    status: 'completed',
    date: '2025-12',
    credential: '/certifications/THM-ZX3ENFTICE.pdf',
    skills: ['Hands-on Labs', 'Security Fundamentals'],
  },
  {
    id: 8,
    name: 'TryHackMe – Web Fundamentals',
    issuer: 'TryHackMe',
    status: 'completed',
    date: '2025-10',
    credential: '/certifications/THM-IO0ENMJOKE.pdf',
    skills: ['Web Security', 'Enumeration', 'Exploitation'],
  },
  {
    id: 9,
    name: 'TryHackMe – Jr Penetration Tester',
    issuer: 'TryHackMe',
    status: 'completed',
    date: '2025-07',
    credential: '/certifications/THM-D1HNOAGTNF.pdf',
    skills: ['Penetration Testing', 'Linux', 'Networking'],
  },
  {
    id: 10,
    name: 'TryHackMe – Cyber Security 101',
    issuer: 'TryHackMe',
    status: 'completed',
    date: '2025-06',
    credential: '/certifications/THM-UIEHN9AGLM.pdf',
    skills: ['Recon', 'Privilege Escalation', 'Reporting'],
  },
  {
    id: 11,
    name: 'TryHackMe – Pre Security',
    issuer: 'TryHackMe',
    status: 'completed',
    date: '2025-02',
    credential: '/certifications/THM-2VA9D29GVH.pdf',
    skills: ['Hands-on Labs', 'Problem Solving', 'Security Fundamentals'],
  },
  {
    id: 12,
    name: 'TOEIC – 850/990',
    issuer: 'ETS',
    status: 'completed',
    date: '2024-05',
    skills: ['English'],
  },
]
