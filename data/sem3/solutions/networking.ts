export const networkingSolutions: Record<string, string> = {
  "net-2024-1a": `**Internet:** The Internet is a global network of interconnected computer networks (billions of devices) that communicate using standard protocols like TCP/IP.

**Internet structure from the perspective of ISPs (hierarchy):**
- **Access ISPs:** Local ISPs that connect homes, universities, and offices directly to the Internet.
- **Regional ISPs:** Connect multiple access ISPs together in a region.
- **Tier-1 ISPs:** Large global backbone networks connected directly to each other (peering) and providing transit to regional ISPs.
- **IXPs (Internet Exchange Points):** Meeting points where ISPs peer directly.
- **Content Provider Networks:** Large companies (like Google, Meta, Cloudflare) running their own private networks connected directly to regional/access ISPs.

*(Draw a pyramid/tree diagram: Tier-1 ISPs at the top connected via IXPs, Regional ISPs in the middle, Access ISPs at the bottom connected to end systems.)*`,

  "net-2025-1c": `In networking textbooks (Kurose & Ross), "host" and "end system" are almost synonyms, though two practical differences are:
1. **Scope:** *End system* emphasizes its **position** at the edge of the network (as opposed to routers/switches in the core). *Host* emphasizes its **role** of hosting/running network applications (clients and servers).
2. **Everyday usage:** *Host* is often used specifically for a device running services or assigned an IP address (e.g., web host), while *end system* refers broadly to any edge device (phones, laptops, IoT sensors, TVs).`,

  "net-2024-1b": `**Given:** Packet size $= F$ bits, $Q$ links in series, each link rate $= R$ bps, no queuing or propagation delay.

**(i) Packet-switched datagram network (header = $2h$ bits):**
Each packet has total size $F + 2h$ bits and is stored-and-forwarded across $Q$ links:
$$\\text{Total delay} = Q \\cdot \\frac{F + 2h}{R}$$

**(ii) Circuit-switched network (setup time $t_s$, header = $h$ bits):**
After setting up the circuit, the packet of size $F + h$ bits flows continuously through the pipe (no store-and-forward per hop):
$$\\text{Total delay} = t_s + \\frac{F + h}{R}$$`,

  "net-2025-1a": `**Note:** *Propagation delay* is the time for a signal to travel across the link distance — it does **not** depend on packet length $L$ or transmission rate $R$!

- $d = 2{,}500\\text{ km} = 2.5 \\times 10^6\\text{ m}$
- $s = 2.5 \\times 10^8\\text{ m/s}$
$$d_{\\text{prop}} = \\frac{d}{s} = \\frac{2.5 \\times 10^6}{2.5 \\times 10^8} = \\mathbf{0.01\\text{ s} = 10\\text{ ms}}$$

- **General formula:** $d_{\\text{prop}} = \\dfrac{d}{s}$.
- **Depends on packet length $L$?** **No.**
- **Depends on transmission rate $R$?** **No.** *(Note: transmission delay $L/R = 8000 / (2\\times 10^6) = 4\\text{ ms}$ is separate.)*`,

  "net-2025-1b": `Links: $R_1 = 500\\text{ kbps} = 0.5\\text{ Mbps}$, $R_2 = 2\\text{ Mbps}$, $R_3 = 1\\text{ Mbps}$.

**(I) Throughput:** Limited by the bottleneck (slowest) link:
$$\\text{Throughput} = \\min(R_1, R_2, R_3) = \\mathbf{500\\text{ kbps}}$$

**(II) Transfer time for $4\\text{ million bytes}$:**
- File size $= 4 \\times 10^6\\text{ bytes} = 32 \\times 10^6\\text{ bits}$.
- Time $= \\dfrac{32 \\times 10^6\\text{ bits}}{500 \\times 10^3\\text{ bits/s}} = \\mathbf{64\\text{ seconds}}$.`,

  "net-2024-1c": `| Task | Layer (TCP/IP / OSI) |
| :--- | :--- |
| (i) Error correction and retransmission | **Transport** (TCP) and **Data Link** (e.g., Wi-Fi) |
| (ii) Carrying frames between adjacent nodes | **Data Link Layer** |
| (iii) Ensure reliable transmission of data | **Transport Layer** (TCP) *(and Data Link)* |
| (iv) End-to-end flow control | **Transport Layer** (TCP) |
| (v) Route determination | **Network Layer** |
| (vi) User services like email and file transfer | **Application Layer** |
| (vii) Congestion control | **Transport Layer** (TCP) |
| (viii) Framing | **Data Link Layer** |`,

  "net-2023-1a": `Given: $d = 20{,}000\\text{ km} = 2 \\times 10^7\\text{ m}$, $s = 2.5 \\times 10^8\\text{ m/s}$, $R = 2\\text{ Mbps} = 2 \\times 10^6\\text{ bps}$.

- Propagation delay: $d_{\\text{prop}} = \\dfrac{2 \\times 10^7}{2.5 \\times 10^8} = 0.08\\text{ s}$.
- **Bandwidth-delay product:**
$$R \\cdot d_{\\text{prop}} = (2 \\times 10^6) \\times 0.08 = \\mathbf{160{,}000\\text{ bits}}$$`,

  "net-2023-1b": `The link can hold at most $R \\cdot d_{\\text{prop}} = 160{,}000\\text{ bits}$ at any instant.

Since the file ($800{,}000$ bits) is larger than $160{,}000$ bits, the maximum number of bits in the link at any given time is **160,000 bits**.`,

  "net-2023-1c": `One bit takes $\\dfrac{1}{R}$ seconds to be pushed onto the link, and during that time the front of the bit travels at speed $s$:
$$\\text{Width of a bit} = \\frac{s}{R}\\text{ meters}$$

*(Note: link length $m$ does not affect the physical width of a bit on the link — it is simply $s/R$.)*`,

  "net-2023-1d": `- **Message (Application layer):** The unit of data exchanged by applications (e.g., an HTTP request or email).
- **Segment (Transport layer):** A message (or piece of it) encapsulated with a transport-layer header (TCP/UDP).
- **Datagram (Network layer):** A segment encapsulated with a network-layer header (IP) for end-to-end routing.
- **Frame (Link layer):** A datagram encapsulated with a link-layer header (and trailer, e.g., Ethernet MAC header + CRC) for hop-to-hop delivery.`,

  "net-2023-6b": `Standard headers: **TCP header = 20 bytes**, **IP header = 20 bytes**.
- Total overhead per datagram $= 20 + 20 = 40$ bytes.
- Application data $= 40$ bytes.
- Total datagram size $= 40 + 40 = 80$ bytes.

**Percentages:**
- Overhead $= \\dfrac{40}{80} = \\mathbf{50\\%}$
- Application data $= \\dfrac{40}{80} = \\mathbf{50\\%}$`,

  "net-2023-7c": `| Step | Protocol Name | Protocol Layer | Purpose |
| :---: | :--- | :--- | :--- |
| 1 | **DHCP** | Application (over UDP) | Gets laptop's IP, subnet mask, default gateway, and DNS server IP (\`ns1.du.ac.bd\`) |
| 2 | **ARP** | Link / Network | Resolves MAC address of the default gateway / DNS server on the LAN |
| 3 | **DNS** | Application (over UDP) | Translates \`student.eis.du.ac.bd\` into its IP address |
| 4 | **TCP** | Transport | Performs 3-way handshake and provides reliable delivery to port 80 |
| 5 | **IP** | Network | Routes datagrams between the laptop and the web server |
| 6 | **HTTP** | Application | Sends \`GET\` request and receives the web page |
| 7 | **IEEE 802.11 (Wi-Fi) / Ethernet** | Data Link & Physical | Transfers frames wirelessly over IIT WLAN and across campus links |`,

  "net-2025-2a": `1 base HTML + 6 objects = **7 objects total**. $1\\text{ RTT} = 60\\text{ ms}$, transmission time per object $= 15\\text{ ms}$.

**(i) Non-persistent HTTP** (new TCP connection per object — $2\\text{ RTT} + T_{\\text{tx}}$ each):
$$7 \\times (2 \\times 60 + 15) = 7 \\times 135 = \\mathbf{945\\text{ ms}}$$

**(ii) Persistent HTTP without pipelining** (1 TCP setup + 1 RTT and $T_{\\text{tx}}$ per object):
$$60 + 7 \\times (60 + 15) = 60 + 525 = \\mathbf{585\\text{ ms}}$$

**(iii) Persistent HTTP with pipelining** (1 TCP setup + 1 RTT for HTML + 1 RTT for all 6 objects together + 7 transmissions):
$$60 + (60 + 15) + (60 + 6 \\times 15) = 60 + 75 + 150 = \\mathbf{285\\text{ ms}}$$`,

  "net-2024-2a": `With **no prior caching**, resolving \`www.iit.du.ac.bd\` goes step by step (draw arrows between each server):

1. Home host $\\to$ **Local DNS server** (ISP): *"What is the IP of \`www.iit.du.ac.bd\`?"*
2. Local DNS $\\to$ **Root DNS server** $\\to$ replies with the **\`.bd\` TLD server**.
3. Local DNS $\\to$ **\`.bd\` TLD server** $\\to$ replies with **\`.ac.bd\` / \`du.ac.bd\` authoritative DNS server**.
4. Local DNS $\\to$ **\`du.ac.bd\` DNS server** $\\to$ replies with **\`iit.du.ac.bd\` authoritative DNS server**.
5. Local DNS $\\to$ **\`iit.du.ac.bd\` DNS server** $\\to$ replies with the **A record (IP address)** of \`www.iit.du.ac.bd\`.
6. Local DNS $\\to$ **Home host** with the IP address (and caches it for its TTL).`,

  "net-2025-2b": `Use **DNS round-robin load balancing** (multiple \`A\` records for the same domain name).

- Configure the authoritative DNS server with several IP addresses pointing to identical mirror/web servers:
  - \`results.educationboard.gov.bd  A  203.0.113.10\`
  - \`results.educationboard.gov.bd  A  203.0.113.11\`
  - \`results.educationboard.gov.bd  A  203.0.113.12\`
- On each DNS query, the server **rotates the order** of the IPs in its reply. Clients usually connect to the **first IP** returned, spreading incoming users evenly across all servers.
- Set a **low TTL** (e.g., 60 seconds) so clients re-query frequently and you can quickly remove a downed server.`,

  "net-2023-2a": `- **(i) IP address of \`www.enterprise.com\`:** **\`142.81.17.206\`** *(follow CNAME \`www.enterprise.com\` $\\to$ \`east2.enterprise.com\`, then its A record)*.
- **(ii) DNS server for \`enterprise.com\`:** Name = **\`dns.enterprise.com\`**, IP = **\`146.54.142.62\`**.
- **(iii) Unique RR types at the authoritative server:** **3** unique types — **\`CNAME\`**, **\`A\`**, and **\`MX\`**.
- **(iv) Record needed if \`enterprise.com\` is hosted on \`west3.enterprise.com\`:** A **\`CNAME\`** record (or an **\`A\`** record with \`west3.enterprise.com\`'s IP address).`,

  "net-2023-2b": `**What went wrong:** By default, **POP3 runs in *download-and-delete* mode**. When Bob retrieved the email on his desktop, the mail server downloaded it and **deleted it from the server**, so his laptop couldn't find it later.

**Solutions:**
1. Switch POP3 to **download-and-keep** mode (*"Leave a copy of messages on server"*), **or**
2. Use **IMAP** instead of POP3 — IMAP keeps all emails synced on the server so Bob can read them from both his desktop and laptop.`,

  "net-2023-2c": `HTTP itself is **stateless**. **Cookies** let servers remember a user across requests using 4 parts:
1. A \`Set-Cookie:\` header in the HTTP **response**.
2. A \`Cookie:\` header in future HTTP **requests**.
3. A cookie file stored in the user's **browser**.
4. A backend **database** on the server mapping the cookie ID to user data.

**Example:** First time you visit an online shop, the server assigns \`Set-Cookie: session_id=8472\` and stores an empty cart for \`8472\`. When you add a laptop and visit checkout, your browser sends \`Cookie: session_id=8472\`, so the server loads your cart.`,

  "net-2024-2b": `Path from Alice (webmail) to Bob (POP3 client):
1. **HTTP** (or HTTPS): Alice's browser sends the email to **Alice's mail server**.
2. **SMTP**: Alice's mail server forwards the email to **Bob's mail server** (port 25).
3. **POP3**: Bob's mail client retrieves the email from **Bob's mail server** (port 110 / 995).

**Application-layer protocols in order:** **HTTP → SMTP → POP3**.`,

  "net-2024-2c": `- **(i) False.** The client sends **4 request messages** (one for the HTML + one for each of the 3 images) and receives 4 responses.
- **(ii) True.** Multiple objects/pages from the same server can share one persistent TCP connection.
- **(iii) False.** \`Date:\` shows when the HTTP response message was generated. **\`Last-Modified:\`** shows when the object was last changed.
- **(iv) True.** TCP flow control limits unacknowledged bytes to at most the receiver's advertised buffer (\`rwnd\`).
- **(v) False.** Host B still sends standalone **ACK segments** without data (no piggybacking required).
- **(vi) False.** TCP sequence numbers count **bytes**, not segments — the next segment starts at $m + \\text{length of segment}$ (only $m+1$ if it carried 1 byte).
- **(vii) False.** Propagation delay ($d/s$) depends only on distance and signal speed — not packet size or data rate.
- **(viii) True.** When traffic intensity $La/R \\ge 1$, queuing delay grows without bound.`,

  "net-2024-3a": `*(Minor typo in paper: \`rdr3.0\` means **\`rdt3.0\`**, the alternating-bit / stop-and-wait reliable data transfer protocol.)*

Draw two vertical timelines (Sender on left, Receiver on right) for each case:
- **(i) No loss:** Sender sends \`pkt0\` $\\to$ Receiver gets \`pkt0\`, sends \`ack0\` $\\to$ Sender sends \`pkt1\` $\\to$ Receiver sends \`ack1\`.
- **(ii) Packet loss:** Sender sends \`pkt1\` (dropped in transit) $\\to$ Sender's timer expires $\\to$ Sender retransmits \`pkt1\` $\\to$ Receiver accepts and sends \`ack1\`.
- **(iii) ACK loss:** Sender sends \`pkt1\` $\\to$ Receiver gets \`pkt1\`, sends \`ack1\` (dropped) $\\to$ Sender times out and resends \`pkt1\` $\\to$ Receiver detects duplicate \`pkt1\`, discards it, resends \`ack1\`.
- **(iv) Premature timeout / delayed ACK:** Sender sends \`pkt1\`, ACK is slow $\\to$ Sender times out and resends \`pkt1\` $\\to$ Receiver drops duplicate and sends another \`ack1\` $\\to$ Sender advances to \`pkt0\` and ignores the duplicate \`ack1\`.`,

  "net-2023-4a": `| Feature | Go-Back-N (GBN) | Selective Repeat (SR) |
| :--- | :--- | :--- |
| **ACK type** | **Cumulative** ACK | **Individual** ACK per packet |
| **Out-of-order packets** | Receiver **discards** them | Receiver **buffers** them |
| **On timeout / loss** | Resends **all** packets from the lost one onward | Resends **only** the missing packet |
| **Receiver buffer** | None (size 1) | Window of size $N$ |
| **Timers** | One timer (for oldest unACKed pkt) | Separate timer per packet |
| **Bandwidth efficiency** | Lower on lossy links | Higher (fewer retransmissions) |`,

  "net-2023-3a": `**Why fast retransmit?** Waiting for a TCP timeout wastes time when a packet is lost, hurting throughput.

**How it works:** When the receiver gets out-of-order segments, it keeps resending the ACK for the last in-order byte (**duplicate ACKs**). When the sender receives **3 duplicate ACKs** (4 identical ACKs total) for the same sequence number, it immediately assumes that segment is lost and **retransmits it before the timer expires**.

**Example:** Sender sends segments 1, 2, 3, 4, 5. Segment 2 is lost. Receiver gets 3, 4, 5 and sends 3 duplicate \`ACK 2\`s. Sender immediately resends segment 2.`,

  "net-2023-3b": `- **Are all requests sent through the same socket?** **No.** A TCP server has a *welcoming socket* on port 80, and creates a **separate connection socket** for each client (one for Host A, one for Host B).
- **Do both sockets have port 80?** **Yes.** Both connection sockets share destination port **80** on Host C — TCP demultiplexes them using the full **4-tuple**: \`(source IP, source port, dest IP, dest port)\`, which differs because Host A and Host B have different source IPs.`,

  "net-2023-3c": `ISN = **453**, each segment = **305 bytes**, 5 segments sent; **1st, 3rd, 4th lost** (only **2nd and 5th arrive**).

**(i) Sequence numbers of the 5 segments:**
- Segment 1: **453** *(lost)*
- Segment 2: $453 + 305 =$ **758** *(arrives)*
- Segment 3: $758 + 305 =$ **1063** *(lost)*
- Segment 4: $1063 + 305 =$ **1368** *(lost)*
- Segment 5: $1368 + 305 =$ **1673** *(arrives)*

**(ii) ACK numbers sent by receiver:**
Since segment 1 (byte 453) never arrives, the receiver still expects byte **453**:
- Seg 1: **\`x\`** (lost)
- Seg 2: **453** *(out of order — still waiting for 453)*
- Seg 3: **\`x\`** (lost)
- Seg 4: **\`x\`** (lost)
- Seg 5: **453** *(still waiting for 453)*`,

  "net-2023-5a": `**TCP Connection Establishment (3-way handshake):**
- Client: \`CLOSED\` $\\to$ sends \`SYN\` $\\to$ \`SYN_SENT\`
- Server: \`LISTEN\` $\\to$ receives \`SYN\`, sends \`SYN-ACK\` $\\to$ \`SYN_RCVD\`
- Client: receives \`SYN-ACK\`, sends \`ACK\` $\\to$ \`ESTABLISHED\`
- Server: receives \`ACK\` $\\to$ \`ESTABLISHED\`

**TCP Connection Closing (4-way tear-down):**
- Client: \`ESTABLISHED\` $\\to$ sends \`FIN\` $\\to$ \`FIN_WAIT_1\`
- Server: sends \`ACK\` $\\to$ \`CLOSE_WAIT\` (Client moves to \`FIN_WAIT_2\`)
- Server: finishes sending, sends \`FIN\` $\\to$ \`LAST_ACK\`
- Client: sends \`ACK\` $\\to$ \`TIME_WAIT\` $\\xrightarrow{\\text{2MSL}}$ \`CLOSED\` (Server receives \`ACK\` $\\to$ \`CLOSED\`).`,

  "net-2025-3a": `ISN(A) = **1000**, ISN(B) = **5000**.

**(i) Three-way handshake:**
1. **A → B:** \`SYN = 1\`, \`Seq = 1000\`
2. **B → A:** \`SYN = 1, ACK = 1\`, \`Seq = 5000\`, \`Ack = 1001\`
3. **A → B:** \`ACK = 1\`, \`Seq = 1001\`, \`Ack = 5001\`

**(ii) Sequence number when A sends 500 bytes:** **\`1001\`**.
**(iii) Acknowledgment number B sends back:** $1001 + 500 =$ **\`1501\`**.`,

  "net-2025-3c": `Why we still need **UDP**:
1. **No connection delay:** Zero handshake — great for DNS and quick queries.
2. **Lower overhead:** Small **8-byte header** (vs. 20 bytes in TCP) and no ACKs/retransmissions.
3. **Fine application control:** Sender controls exactly when and how fast to send (no congestion throttling).
4. **Best for real-time apps:** Voice/video calls, live streaming, and gaming prefer slight packet loss over late retransmitted packets.
5. **No connection state:** Servers can handle many more stateless clients at once.`,

  "net-2023-4b": `Reading the plot (initial \`cwnd = 1\`, initial \`ssthresh = 8\`):
- **(i) Slow start (exponential growth):** RTTs **1–2**, **4–6**, and **14–16** *(Wait — verify exact ticks: jumps 1→2→4 at 1–3, drops to 1 at 4, grows 1→2→3... linearly after? From the graph: at 1→2→4 it's slow start [1–3], drops to 1 at 4, linear 1→10 from [4–12], timeout drop to 1 at 13, doubles 1→2→4→8 from [13–16], then linear).*
- **(ii) Congestion avoidance (linear growth +1 per RTT):** Roughly **[4–12]**, **[16–17]**, **[18–21]**, **[22–40]**.
- **(iii) Fast recovery:** None explicitly shown as a flat plateau (or briefly at RTT **17–18** and **21–22** where \`cwnd\` drops slightly instead of going to 1).
- **(iv) Packet loss via timeout (\`cwnd\` drops to 1):** After RTT **3** (at 4) and after RTT **12** (at 13).
- **(v) Packet loss via triple duplicate ACK (\`cwnd\` halved / dips without hitting 1):** After RTT **17** and after RTT **21**.
- **(vi) When \`ssthresh\` changes:** Whenever a loss happens — after RTT **3** (drops to 2), after RTT **12** (drops to 5), after RTT **17** (drops to ~4), and after RTT **21** (drops to ~5).`,

  "net-2024-3c": `Reading the TCP Reno plot cleanly:
- **(a) Slow start:** Rounds **1–6** and **23–26** *(exponential doubling)*.
- **(b) Congestion avoidance:** Rounds **6–16** and **17–22** *(linear +1 per round)*.
- **(c) After round 16:** **Triple duplicate ACK** (\`cwnd\` halves from 42 to ~21, does not drop to 1).
- **(d) After round 22:** **Timeout** (\`cwnd\` resets all the way to **1**).
- **(e) Initial \`ssthresh\` (round 1):** **32** *(where slow start switches to congestion avoidance at round 6)*.
- **(f) \`ssthresh\` at round 18:** $42 / 2 =$ **21**.
- **(g) \`ssthresh\` at round 24:** $26 / 2 =$ **13**.
- **(h) Which round sends the 70th segment?**
  Sum cumulative segments sent:
  R1: 1 (total 1) · R2: 2 (3) · R3: 4 (7) · R4: 8 (15) · R5: 16 (31) · R6: 32 (63) · R7: 33 (96).
  So the **70th segment** is sent during round **7**.`,

  "net-2025-4c": `- **Slow Start:** Starts with \`cwnd = 1 MSS\`. For every ACK received, \`cwnd\` grows by 1 MSS — effectively **doubling every RTT** (exponential growth) until \`cwnd >= ssthresh\`.
- **Congestion Avoidance:** Once \`cwnd >= ssthresh\`, growth slows to **+1 MSS per RTT** (linear growth) to probe cautiously for spare bandwidth.
- **When congestion avoidance ends (packet loss):**
  - On **timeout:** \`ssthresh = cwnd / 2\`, \`cwnd = 1 MSS\`, go back to **slow start**.
  - On **3 duplicate ACKs (TCP Reno):** \`ssthresh = cwnd / 2\`, \`cwnd = ssthresh\` (+3 MSS), enter **fast recovery** then continue in congestion avoidance.`,

  "net-2024-7a": `**Two main functions of a datagram-based network layer:**
1. **Forwarding:** Moving a packet from a router's input link to the right output link using its forwarding table (local, per-router).
2. **Routing:** Computing the end-to-end paths from source to destination across the network (global, using routing algorithms).

**Additional functions of a VC-based (virtual-circuit) network layer:**
- **Connection setup & teardown** (creating and removing VC numbers along the path before/after data flows).
- **Per-connection state maintenance** in every router along the path (VC table mapping incoming to outgoing VC numbers).
- Often **resource reservation / QoS** guarantees per virtual circuit.`,

  "net-2025-6b": `- **Data plane (forwarding):** Runs **locally on each router** in hardware (nanoseconds). It inspects an arriving packet's header and uses the router's forwarding table to move it to the right output link.
- **Control plane (routing):** Runs **network-wide** in software (milliseconds–seconds). It determines *how* packets are routed across the entire network (via routing protocols like OSPF/BGP or an SDN controller) and fills in the routers' forwarding tables.`,

  "net-2023-5b": `Original datagram: **4,000 bytes** = 20 B header + **3,980 B payload**, **ID = 100**. MTU = **1,500 bytes** → max payload per fragment = $1500 - 20 = 1480$ bytes (already divisible by 8!).

| Fragment | ID | Total Size | Payload | MF Flag | Offset (bytes ÷ 8) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 100 | 1,500 B | 1,480 B | **1** | **0** |
| 2 | 100 | 1,500 B | 1,480 B | **1** | **185** ($1480/8$) |
| 3 | 100 | 1,040 B | 1,020 B | **0** | **370** ($2960/8$) |

*(Check: $1480 + 1480 + 1020 = 3980$ bytes payload!)*`,

  "net-2025-6a": `Original datagram: **4,500 bytes** = 20 B header + **4,480 B payload**. MTU = **1,500 bytes** → max payload per fragment = 1,480 B (divisible by 8).

- **(i) Number of fragments:** $\\lceil 4480 / 1480 \\rceil =$ **4 fragments**.
- **(ii) Fragment sizes & (iii) Offsets:**

| Fragment | Total Size | Payload | MF Flag | Offset (bytes ÷ 8) |
| :---: | :---: | :---: | :---: | :---: |
| 1 | **1,500 B** | 1,480 B | 1 | **0** |
| 2 | **1,500 B** | 1,480 B | 1 | **185** |
| 3 | **1,500 B** | 1,480 B | 1 | **370** |
| 4 | **60 B** | 40 B | 0 | **555** ($4440/8$) |

- **(iv) If one fragment is lost:** The destination cannot reassemble the full IP datagram, so it discards all received fragments after a timeout. Upper layers (like TCP) must retransmit the **entire** datagram.`,

  "net-2024-4b": `**Why we need NAT (Network Address Translation):** IPv4 addresses are scarce. NAT lets an entire home/office network share **one public IP address** while using private IPs (e.g., \`192.168.1.x\`) inside, and also hides internal devices from direct outside access.

**How it works (example):**
1. Inside host \`192.168.1.2:4000\` requests a website \`93.184.216.34:80\`.
2. NAT router replaces the source with its public IP + new port (say \`203.0.113.5:50001\`) and records \`(192.168.1.2:4000 ↔ 203.0.113.5:50001)\` in its **NAT translation table**.
3. When the reply arrives at \`203.0.113.5:50001\`, the router looks up the table and forwards it back to \`192.168.1.2:4000\`.`,

  "net-2024-4c": `Each organization needs ~1,000 IPs. Smallest power of 2 $\\ge 1002$ is **$1024 = 2^{10}$** → **10 host bits** → subnet mask **\`/22\`** (step of 4 in the 3rd octet).

| Org | Network Address | First Usable IP | Mask |
| :---: | :--- | :--- | :---: |
| A | \`200.100.0.0/22\` | \`200.100.0.1\` | \`/22\` |
| B | \`200.100.4.0/22\` | \`200.100.4.1\` | \`/22\` |
| C | \`200.100.8.0/22\` | \`200.100.8.1\` | \`/22\` |
| D | \`200.100.12.0/22\` | \`200.100.12.1\` | \`/22\` |
| E | \`200.100.16.0/22\` | \`200.100.16.1\` | \`/22\` |
| F | \`200.100.20.0/22\` | \`200.100.20.1\` | \`/22\` |
| G | \`200.100.24.0/22\` | \`200.100.24.1\` | \`/22\` |
| H | \`200.100.28.0/22\` | \`200.100.28.1\` | \`/22\` |`,

  "net-2025-6c": `Block: \`192.168.50.0/24\`. Allocate largest to smallest using **VLSM**:

| Subnet | Hosts Needed | Block Size | Prefix | Network Address | Usable Host Range | Broadcast |
| :---: | :---: | :---: | :---: | :--- | :--- | :--- |
| A | 100 | 128 ($2^7$) | **\`/25\`** | \`192.168.50.0/25\` | \`.1\` – \`.126\` | \`192.168.50.127\` |
| B | 50 | 64 ($2^6$) | **\`/26\`** | \`192.168.50.128/26\` | \`.129\` – \`.190\` | \`192.168.50.191\` |
| C | 25 | 32 ($2^5$) | **\`/27\`** | \`192.168.50.192/27\` | \`.193\` – \`.222\` | \`192.168.50.223\` |
| D | 10 | 16 ($2^4$) | **\`/28\`** | \`192.168.50.224/28\` | \`.225\` – \`.238\` | \`192.168.50.239\` |`,

  "net-2023-5c": `All subnets share prefix \`223.1.17/24\`. Allocate largest first:
- **Subnet 2 (≥90 interfaces):** needs $128$ addresses → **\`223.1.17.0/25\`** (126 usable).
- **Subnet 1 (≥60 interfaces):** needs $64$ addresses → **\`223.1.17.128/26\`** (62 usable).
- **Subnet 3 (≥12 interfaces):** needs $16$ addresses → **\`223.1.17.192/28\`** (14 usable).`,

  "net-2023-6a": `Path: **Host 1 — R1 — R2 — R3 — Host 2** (3 routers = 4 links).
- **Interfaces traveled over:** $1\\text{ (src)} + 2 \\times 3\\text{ (routers)} + 1\\text{ (dst)} =$ **8 interfaces**.
- **Forwarding tables indexed:** **3 forwarding tables** (one at each router — hosts just send to their default gateway). *(Or 4 if counting the source host's simple local routing table; state clearly!)*`,

  "net-2023-6c": `- **How IPs are assigned to the 5 PCs:** The wireless router runs a built-in **DHCP server** and assigns each PC a **private IP address** (e.g., \`192.168.1.2\`–\`192.168.1.6\`).
- **Does it use NAT? Yes.** Because the ISP gave the router only **one public IP**, the router must use NAT to translate traffic from all 5 private PCs onto that single public IP when communicating with the Internet.`,

  "net-2023-6d": `DHCP follows the **4-step DORA process** (draw arrows between Client and Server):
1. **Discover** *(Client → Broadcast):* *"Is there a DHCP server on this LAN?"*
2. **Offer** *(Server → Client/Broadcast):* *"Here is an offered IP, subnet mask, gateway, DNS, and lease time."*
3. **Request** *(Client → Broadcast):* *"I accept this offered IP."*
4. **ACK** *(Server → Client/Broadcast):* *"Confirmed — the IP is yours for the lease duration."*`,

  "net-2024-7c": `\`131.23.56.23\` and \`131.23.67.9\` are both **Class B** addresses (first octet 128–191).

With **no subnetting**, the default Class B mask is **\`/16\`** (\`255.255.0.0\`).
- Network ID of source: **\`131.23.0.0\`**
- Network ID of destination: **\`131.23.0.0\`**

Since both hosts are on the **exact same network**, delivery is **direct** (no router needed).`,

  "net-2025-7a": `Match the longest prefix from the forwarding table:
- **(i) \`11001000 00010111 00010110 10100001\`:** matches \`11001000 00010111 00010\` (21 bits) → **Link Interface 0**.
- **(ii) \`11001000 00010111 00011000 10101010\`:** matches both \`...00011\` (21 bits → 2) and \`...00011000\` (24 bits → 1). Longest prefix wins → **Link Interface 1**.`,

  "net-2025-7b": `**(i) Why tunneling is needed:** IPv4-only routers in the middle **cannot read or forward IPv6 headers**. Tunneling lets IPv6 islands talk across that IPv4 backbone without upgrading every router at once.

**(ii) How it works (draw diagram):**
- At the **entry dual-stack router**, the entire **IPv6 datagram is placed inside the payload of an IPv4 packet** (protocol field = \`41\`).
- Middle IPv4 routers forward it normally like any IPv4 packet.
- At the **exit dual-stack router**, the IPv4 header is stripped off and the original **IPv6 datagram** is delivered inside the second IPv6 network.`,

  "net-2025-7c": `**Dijkstra's Algorithm from source \`x\`:**

| Step | $N'$ (Visited) | $D(v), p(v)$ | $D(w), p(w)$ | $D(y), p(y)$ | $D(z), p(z)$ | $D(u), p(u)$ | $D(t), p(t)$ |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | $\\{x\\}$ | **3, x** | 6, x | 6, x | 8, x | $\\infty$ | $\\infty$ |
| 1 | $\\{x, v\\}$ | — | 6, x | 6, x | 8, x | **6, v** | 7, v |
| 2 | $\\{x, v, u\\}$ | — | **6, x** | 6, x | 8, x | — | 7, v |
| 3 | $\\{x, v, u, w\\}$ | — | — | **6, x** | 8, x | — | 7, v |
| 4 | $\\{x, v, u, w, y\\}$ | — | — | — | 8, x | — | **7, v** |
| 5 | $\\{x, v, u, w, y, t\\}$ | — | — | — | **8, x** | — | — |
| 6 | $\\{x, v, u, w, y, t, z\\}$ | — | — | — | — | — | — |

**Final shortest-path tree (from \`x\`):**
- Edges: \`x–v (3)\`, \`x–w (6)\`, \`x–y (6)\`, \`x–z (8)\`, \`v–u (3)\` (dist 6), \`v–t (4)\` (dist 7). *(Ties: \`w\` and \`u\` can also be reached at dist 6 via \`x–v–u\` etc.)*`,

  "net-2024-5a": `Possible **link-layer services**: framing, link access (MAC), reliable delivery, flow control, error detection, error correction, half/full-duplex.

- **Corresponding services in IP:** None directly for reliability/flow control — IP is *best-effort* (it only has a header checksum for basic error detection, not full link reliability).
- **Corresponding services in TCP:** **Reliable delivery** (retransmission/ACKs), **flow control**, and **error detection** (checksum).`,

  "net-2024-5b": `- **ARP Query is broadcast** (\`FF-FF-FF-FF-FF-FF\`) because the sender **does not know** which host on the LAN owns the target IP address, so it has to ask *everyone*.
- **ARP Response is unicast** (sent directly to the requester's specific MAC address) because the query already included the sender's MAC address — so there is no need to bother other hosts on the LAN.`,

  "net-2024-5c": `**CSMA/CA (Collision Avoidance)** is used in Wi-Fi (802.11) because wireless radios cannot easily detect collisions while transmitting.

- **Before sending:** Sense the channel. If idle for **DIFS**, send the frame (or pick a random backoff if busy).
- **RTS/CTS (optional):** Send a short **RTS** frame; AP replies with **CTS** reserving the channel so hidden terminals stay quiet.
- **No collision detection — uses ACKs:** Receiver waits **SIFS** and replies with an **ACK**. If the sender receives **no ACK**, it assumes a collision happened, doubles its random backoff window, and retries.`,

  "net-2025-4a": `- **Why collisions still occur in CSMA:** Because of **propagation delay**. Station A can start transmitting, and before its signal reaches Station B, B senses the channel as idle and also transmits — causing a collision.
- **How CSMA/CD detects collisions (wired):** While sending, a station listens on the wire and compares the signal level to what it sent. If they differ, a collision occurred $\\implies$ stop sending, send a jam signal, and wait a random binary exponential backoff.
- **Why collision detection is hard in wireless:** The outgoing transmit signal is millions of times stronger than any incoming collision signal at the same antenna (self-interference), plus the **hidden terminal problem**.`,

  "net-2025-4b": `| Feature | Pure ALOHA | Slotted ALOHA |
| :--- | :--- | :--- |
| **Time sync** | None — send **anytime** | Time divided into slots — send only at **slot start** |
| **Vulnerable period** | $2T$ (two frame times) | $T$ (one frame time) |
| **Max efficiency** | **18.4%** ($1/2e$) | **36.8%** ($1/e$) |
| **Collisions** | More frequent | Cut in half |`,

  "net-2025-5c": `**No, there would be no advantage** (it would actually make things slower).

The whole point of RTS/CTS is that they are **tiny** frames — if two RTS frames collide, very little airtime is wasted compared to colliding a huge DATA frame. If RTS/CTS were just as long as DATA and ACK, colliding an RTS would waste **just as much** airtime as colliding DATA, while adding two extra full frame times of overhead to every single transmission.`,

  "net-2024-6a": `A **MAC address** is a permanent, 48-bit hardware address burned into a network interface card (NIC) for hop-to-hop delivery on a local link.

- **Portable (MAC):** It stays **with the device** even if you move your laptop from IIT to your home Wi-Fi or another country.
- **Not portable (IP):** An IP address depends on **which network/subnet** you are attached to (hierarchical). Moving to a different network gives you a new IP address.`,

  "net-2023-7a": `Packet travels from **node D** (\`09-1D-20-2E-EC-7E\`, \`128.119.118.109\`) to **node B** (\`6B-F0-88-59-DF-FA\`, \`128.119.176.40\`) through the router (right interface \`18-71-E5-7B-E2-20\`, \`128.119.118.154\`; top interface toward B \`EF-04-C2-0E-34-40\`, \`128.119.176.72\`):

- **(i) Destination MAC at point 5:** \`18-71-E5-7B-E2-20\` *(router's interface on D's subnet)*
- **(ii) Destination IP at point 5:** \`128.119.176.40\` *(node B's IP — IP never changes!)*
- **(iii) Do MAC addresses change at point 4?** **No** *(a switch is Layer 2 and does not rewrite MAC headers)*.
- **(iv) Do MAC addresses change at point 3?** **Yes** *(the router strips the old frame and builds a new frame for B's subnet)*.
- **(v) Source MAC at point 3:** \`EF-04-C2-0E-34-40\` *(router's interface toward B)*
- **(vi) Destination MAC at point 3:** \`6B-F0-88-59-DF-FA\` *(node B's MAC)*

*(Small scan note: check digits on the router's printed MAC labels directly on the image if any look blurry.)*`,

  "net-2023-7b": `A switch is **self-learning** — it builds its **MAC switching table** automatically by watching incoming frames:

1. Whenever a frame arrives on interface $i$ with source MAC \`S\`, the switch records \`(S, interface i, TTL)\`.
2. To forward the frame to destination MAC \`D\`:
   - If \`D\` is in the table, forward **only** to that interface.
   - If \`D\` is not in the table yet, **flood** (send out all interfaces except $i$).

**Example:** Host A sends a frame to Host B on port 1. The switch learns \`(A → port 1)\` and floods to find B. When B replies on port 3, the switch learns \`(B → port 3)\`. Next time A and B talk, frames go directly between ports 1 and 3.`,
};
