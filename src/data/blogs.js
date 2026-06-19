export const blogs = [
  {
    id: 1,
    title: 'Understanding SQL Injection: A Deep Dive',
    excerpt: 'SQL injection remains one of the most critical vulnerabilities in web applications. In this post, we explore how attackers exploit these flaws and how to defend against them with proper parameterized queries and input validation.',
    category: 'WEB SECURITY',
    date: 'March 10, 2025',
    readTime: 8,
    tags: ['sql-injection', 'owasp', 'web-security'],
    content: `
## Introduction

SQL Injection (SQLi) is a code injection technique that might destroy your database. It is one of the most common web hacking techniques. It is the placement of malicious code in SQL statements, via web page input.

## What is SQL Injection?

SQL injection is a web security vulnerability that allows an attacker to interfere with the queries that an application makes to its database. It generally allows an attacker to view data that they are not normally able to retrieve.

## How Does It Work?

Consider a simple login query:
\`\`\`sql
SELECT * FROM users WHERE username = 'admin' AND password = 'password';
\`\`\`

An attacker could input: \`admin' --\` as the username, resulting in:
\`\`\`sql
SELECT * FROM users WHERE username = 'admin' --' AND password = '';
\`\`\`

The double dash (\`--\`) comments out the rest of the query, effectively bypassing password validation.

## Types of SQL Injection

### 1. In-Band SQLi (Classic)
The attacker uses the same communication channel to launch the attack and gather results.

- **Error-based SQLi**: Relies on error messages from the database server
- **Union-based SQLi**: Uses UNION SQL operator to combine results

### 2. Inferential SQLi (Blind)
No data is transferred, but the attacker can reconstruct the database structure.

- **Boolean-based Blind SQLi**: Sends queries that return true/false responses
- **Time-based Blind SQLi**: Sends queries that force database to wait

### 3. Out-of-band SQLi
Uses different channels for attack and data retrieval (DNS or HTTP requests).

## Prevention Techniques

1. **Use Parameterized Queries / Prepared Statements**
\`\`\`python
cursor.execute("SELECT * FROM users WHERE username = %s AND password = %s", (username, password))
\`\`\`

2. **Input Validation** — Whitelist allowed characters and reject unexpected input
3. **Use ORM frameworks** — Abstracts raw SQL queries
4. **Principle of Least Privilege** — Database accounts should have minimal permissions
5. **Web Application Firewall (WAF)** — First line of defense

## Conclusion

SQL injection vulnerabilities are entirely preventable. By using parameterized queries, validating all inputs, and following the principle of least privilege, developers can protect their applications from this critical threat.
    `,
  },
  {
    id: 2,
    title: 'Setting Up a Home Lab for Penetration Testing',
    excerpt: 'Want to practice ethical hacking without legal risk? Building a home lab is the answer. This guide walks through setting up Kali Linux, Metasploitable, and VulnHub machines in a safe, isolated environment.',
    category: 'PENTESTING',
    date: 'February 22, 2025',
    readTime: 12,
    tags: ['kali-linux', 'home-lab', 'pentesting'],
    content: `
## Why Build a Home Lab?

A home lab is essential for anyone serious about cybersecurity. It provides a safe, legal environment to practice offensive and defensive techniques, test tools, and develop skills without risking real systems.

## Hardware Requirements

You don't need expensive hardware to start:
- **Minimum**: 8GB RAM, 4-core CPU, 100GB storage
- **Recommended**: 16GB RAM, 8-core CPU, 500GB SSD
- Old laptops or desktops work perfectly

## Software Stack

### Hypervisor Options
- **VirtualBox** (Free, cross-platform)
- **VMware Workstation Pro** (Paid, better performance)
- **Proxmox** (Free, enterprise-grade, runs on dedicated hardware)

### Attack Machines
- **Kali Linux** — The go-to pentesting distro
- **Parrot OS** — Lighter alternative to Kali
- **BlackArch** — Arch-based with massive tool repository

### Vulnerable Target VMs
- **Metasploitable 2/3** — Intentionally vulnerable Linux
- **DVWA** (Damn Vulnerable Web App)
- **VulnHub** machines — Hundreds of CTF-style VMs
- **HackTheBox** or **TryHackMe** — Online platforms

## Network Configuration

Isolate your lab from your home network:
\`\`\`
[Home Router] 
     |
[Lab Switch/Host-only Network]
     |         |
[Kali Linux]  [Target VMs]
\`\`\`

Use **Host-Only** or **Internal Network** mode in VirtualBox — never bridge vulnerable VMs to your real network.

## Essential Tools to Install

1. **Nmap** — Network scanning
2. **Metasploit Framework** — Exploitation
3. **Burp Suite** — Web application testing
4. **Wireshark** — Traffic analysis
5. **John the Ripper / Hashcat** — Password cracking

## Getting Started

1. Install VirtualBox + Extension Pack
2. Create a host-only network adapter (192.168.56.0/24)
3. Import Kali Linux OVA
4. Download and import Metasploitable 2
5. Start hacking legally!

## Conclusion

Your home lab is your training ground. Spend time here before touching real engagements. The more you practice, the more intuitive security concepts become.
    `,
  },
  {
    id: 3,
    title: 'Wireshark for Beginners: Capturing Your First Packets',
    excerpt: 'Wireshark is the world\'s most widely used network protocol analyzer. Learn how to capture, filter, and analyze network traffic to troubleshoot issues and detect malicious activity on your network.',
    category: 'NETWORK SECURITY',
    date: 'February 5, 2025',
    readTime: 10,
    tags: ['wireshark', 'networking', 'packet-analysis'],
    content: `
## What is Wireshark?

Wireshark is a free, open-source packet analyzer used for network troubleshooting, analysis, software development, and education. It captures network traffic in real-time and displays it in human-readable format.

## Installation

Available for Windows, macOS, and Linux:
- **Windows/macOS**: Download from wireshark.org
- **Linux**: \`sudo apt install wireshark\`

## Your First Capture

1. Launch Wireshark
2. Select your network interface (usually eth0 or wlan0)
3. Click the blue shark fin to start capturing
4. Browse a website or ping a server
5. Click the red square to stop

## Understanding the Interface

The main window has three panes:
- **Packet List**: Overview of all captured packets
- **Packet Details**: Expandable protocol breakdown
- **Packet Bytes**: Raw hex/ASCII representation

## Essential Display Filters

\`\`\`
http                    # Filter HTTP traffic
tcp.port == 80          # Traffic on port 80
ip.addr == 192.168.1.1  # Traffic to/from IP
dns                     # DNS queries only
tcp.flags.syn == 1      # SYN packets (connection attempts)
!(arp or dns or icmp)   # Exclude noisy protocols
\`\`\`

## Analyzing a TCP Handshake

Filter: \`tcp and ip.addr == <target-ip>\`

You'll see the classic three-way handshake:
1. **SYN** — Client initiates connection
2. **SYN-ACK** — Server acknowledges
3. **ACK** — Client confirms

## Detecting Suspicious Activity

Look for:
- **Port scans**: Multiple SYN packets to different ports
- **ARP poisoning**: Duplicate IP-MAC mappings
- **DNS tunneling**: Unusually large DNS packets
- **Cleartext credentials**: HTTP POST requests with passwords

## Exporting Data

- **File → Export Specified Packets** — Save filtered results
- **File → Export Objects** — Extract files from HTTP/FTP sessions

## Conclusion

Wireshark is an indispensable tool in any security professional's arsenal. Practice capturing different types of traffic to develop your packet analysis intuition.
    `,
  },
  {
    id: 4,
    title: 'The Art of Social Engineering: Techniques & Defenses',
    excerpt: 'Technical defenses can be bypassed with the right human interaction. Social engineering exploits psychology rather than code. Understanding these techniques is the first step to building a human firewall.',
    category: 'SOCIAL ENGINEERING',
    date: 'January 18, 2025',
    readTime: 9,
    tags: ['social-engineering', 'phishing', 'security-awareness'],
    content: `
## What is Social Engineering?

Social engineering is the psychological manipulation of people into performing actions or divulging confidential information. Unlike technical attacks, it targets human vulnerabilities — trust, authority, urgency, and fear.

## Why it Works

Humans are the weakest link in any security chain. Even the most hardened systems can be compromised by a convincing phone call or email. Social engineers exploit:

- **Authority bias** — We comply with those who seem legitimate
- **Urgency/Scarcity** — Time pressure overrides careful thinking
- **Reciprocity** — We feel obligated to return favors
- **Social proof** — We follow what others are doing
- **Liking** — We comply with people we like

## Common Attack Vectors

### Phishing
Mass email campaigns mimicking legitimate organizations to steal credentials.

### Spear Phishing
Targeted phishing using personal information to craft convincing messages.

### Vishing (Voice Phishing)
Phone calls impersonating IT support, banks, or government agencies.

### Pretexting
Creating fabricated scenarios to extract information (e.g., fake IT audit).

### Baiting
Leaving infected USB drives in parking lots, relying on curiosity.

### Tailgating/Piggybacking
Physically following authorized personnel into restricted areas.

## Real-World Example

The 2020 Twitter hack began with a vishing attack — hackers called Twitter employees pretending to be IT staff, obtained credentials, and gained access to internal tools.

## Defense Strategies

1. **Security Awareness Training** — Regular, engaging education
2. **Phishing Simulations** — Test employees with fake campaigns
3. **Verify Before Trust** — Always verify identity through known channels
4. **Slow Down** — Urgency is a red flag, not a reason to rush
5. **Clear Reporting Procedures** — Make it easy to report suspicious activity
6. **Principle of Least Privilege** — Limit what any one person can access

## Conclusion

Building a security-aware culture is more effective than any technical control. Humans can be your greatest vulnerability or your strongest defense — it depends on training.
    `,
  },
]
