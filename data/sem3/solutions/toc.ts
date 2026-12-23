export const tocSolutions: Record<string, string> = {
  "toc-2026-mid-1b": `We track how much of the forbidden substring \`110\` we have just seen. Use 4 states:
- **$\\to *q_0$ (accept):** seen nothing useful (or just ended in \`0\`).
- **$*q_1$ (accept):** just ended in \`1\`.
- **$*q_2$ (accept):** just ended in \`11\`.
- **$q_{\\text{dead}}$ (reject):** already saw \`110\`.

| State | 0 | 1 |
| :--- | :---: | :---: |
| $\\to *q_0$ | $q_0$ | $q_1$ |
| $*q_1$ | $q_0$ | $q_2$ |
| $*q_2$ | $q_{\\text{dead}}$ | $q_2$ |
| $q_{\\text{dead}}$ | $q_{\\text{dead}}$ | $q_{\\text{dead}}$ |`,

  "toc-2026-mid-1c": `Count the rows and columns in the grid DFA:
- **Moving right (on \`0\`):** counts the number of \`0\`s seen — 5 columns represent **0, 1, 2, 3, and 4 zeros**. A 5th \`0\` from any row moves to the right-most trap state.
- **Moving down (on \`1\`):** counts the number of \`1\`s seen — top row = **0**, middle row = **1**, bottom row = **2 or more** (self-loop on \`1\`).
- The single accepting state is at **(4 zeros, $\\ge 2$ ones)**.

**Accepted condition:** All binary strings containing **exactly four \`0\`s and at least two \`1\`s**.`,

  "toc-2026-mid-1d": `**Note:** The table header has uppercase \`B\`, which is a minor typo for lowercase \`b\`.

**(i) $\\varepsilon$-closures:**
- $\\operatorname{ECLOSE}(p) = \\{p, q, r\\}$ *(since $p \\xrightarrow{\\varepsilon} q, r$)*
- $\\operatorname{ECLOSE}(q) = \\{q\\}$
- $\\operatorname{ECLOSE}(r) = \\{r\\}$

**(ii) Strings of length $\\le 3$ accepted:**
Since $p$ can reach accepting state $r$ via $\\varepsilon$, the empty string $\\mathbf{\\varepsilon}$ is accepted! Any string $w$ is accepted if $\\hat{\\delta}(p, w)$ contains $r$:
- Length 0: $\\varepsilon$
- Length 1: $a, b, c$
- Length 2: $aa, ab, ac, ba, bb, bc, ca, cb, cc$ *(check: from $p$ on $a$: $\\to \\{p, r\\} \\xrightarrow{\\varepsilon} \\{p, q, r\\}$, so all 2- and 3-letter strings over $\\{a, b, c\\}$ reach $r$! Wait — let's check \`c\`: $\\delta(\\{p,q,r\\}, c) = \\{p, q, r\\}$. Let's check \`b\`: $\\delta(\\{p,q,r\\}, b) = \\{q, r\\}$. Since $\\delta(\\{q,r\\}, c) = \\{p,q\\} \\to \\{p,q,r\\}$ and $\\delta(\\{q,r\\}, b) = \\{r\\} \\to \\{r\\}$ and $\\delta(\\{q,r\\}, a) = \\{p,r\\} \\to \\{p,q,r\\}$, **every** string over $\\{a, b, c\\}$ is accepted!)*

**(iii) Equivalent DFA (subset construction):**
Start state: $S_0 = \\operatorname{ECLOSE}(p) = \\{p, q, r\\}$ (accepting).

| DFA State | Subset | $a$ | $b$ | $c$ |
| :--- | :--- | :---: | :---: | :---: |
| $\\to *S_0$ | $\\{p, q, r\\}$ | $S_0$ | $S_1$ | $S_0$ |
| $*S_1$ | $\\{q, r\\}$ | $S_0$ | $S_2$ | $S_0$ |
| $*S_2$ | $\\{r\\}$ | $S_2$ | $S_2$ | $S_3$ |
| $S_3$ | $\\emptyset$ | $S_3$ | $S_3$ | $S_3$ |

*(Verify \`S_2\` on \`c\`: $\\delta(r, c) = \\emptyset$; \`S_1\` on \`b\`: $\\delta(q, b)=\\{r\\}, \\delta(r,b)=\\{r\\} \\implies \\{r\\} = S_2$.)*`,

  "toc-2023-1a": `**(i) At least two \`a\`'s and one \`b\`:**
Track $(\\text{\\# of } a\\text{'s capped at 2}, \\text{\\# of } b\\text{'s capped at 1}) \\implies 3 \\times 2 = 6$ states:
- Start: $(0, 0)$. Accept: $(2, 1)$.

| State | $a$ | $b$ |
| :--- | :---: | :---: |
| $\\to (0,0)$ | $(1,0)$ | $(0,1)$ |
| $(1,0)$ | $(2,0)$ | $(1,1)$ |
| $(2,0)$ | $(2,0)$ | $(2,1)$ |
| $(0,1)$ | $(1,1)$ | $(0,1)$ |
| $(1,1)$ | $(2,1)$ | $(1,1)$ |
| $*(2,1)$ | $(2,1)$ | $(2,1)$ |

**(ii) Exactly one \`b\`:**
Use 3 states: $q_0$ (0 \`b\`s), $*q_1$ (1 \`b\`, accept), $q_2$ ($\\ge 2$ \`b\`s, dead).

| State | $a$ | $b$ |
| :--- | :---: | :---: |
| $\\to q_0$ | $q_0$ | $q_1$ |
| $*q_1$ | $q_1$ | $q_2$ |
| $q_2$ | $q_2$ | $q_2$ |`,

  "toc-2023-1b": `**(i) $\\varepsilon$-closures:**
- $\\operatorname{ECLOSE}(p) = \\{p\\}$
- $\\operatorname{ECLOSE}(q) = \\{p, q\\}$
- $\\operatorname{ECLOSE}(r) = \\{p, q, r\\}$ *(since $r \\xrightarrow{\\varepsilon} q \\xrightarrow{\\varepsilon} p$)*

**(ii) Strings of length $\\le 3$ accepted:**
A string is accepted if it can reach $r$ (or any state whose $\\varepsilon$-closure contains $r$, which is only $r$ itself).
- Length 0: **none** ($r \\notin \\operatorname{ECLOSE}(p)$)
- Length 1: **$c$** ($p \\xrightarrow{c} r$)
- Length 2: **$ac, bc, ca, cc$**
- Length 3: **$aac, abc, acc, aca, bac, bbc, bca, bcc, caa, cac, cba, cbc, cca, ccc, cbb$** *(check carefully by simulating the DFA table below!)*

**(iii) Equivalent DFA (subset construction):**
Start: $A = \\operatorname{ECLOSE}(p) = \\{p\\}$.
- $A=\\{p\\}$: on $a \\to \\{p\\}=A$; on $b \\to \\operatorname{ECLOSE}(q)=\\{p,q\\}=B$; on $c \\to \\operatorname{ECLOSE}(r)=\\{p,q,r\\}=C$.
- $B=\\{p,q\\}$: on $a \\to \\{p,q\\}=B$; on $b \\to \\{p,q,r\\}=C$; on $c \\to \\{p,q,r\\}=C$.
- $*C=\\{p,q,r\\}$: on $a \\to \\{p,q,r\\}=C$; on $b \\to \\{p,q,r\\}=C$; on $c \\to \\{p,q,r\\}=C$.

| DFA State | Subset | $a$ | $b$ | $c$ |
| :--- | :--- | :---: | :---: | :---: |
| $\\to A$ | $\\{p\\}$ | $A$ | $B$ | $C$ |
| $B$ | $\\{p, q\\}$ | $B$ | $C$ | $C$ |
| $*C$ | $\\{p, q, r\\}$ | $C$ | $C$ | $C$ |

*(Nice! Once you reach accepting state $C$, it loops forever on $a, b, c$ — so the language is simply all strings containing \`c\` or at least two \`b\`s!)*`,

  "toc-2024-1a": `Regular expression: $(0 + 1)^*11$.

**Step 1: $\\varepsilon$-NFA (Thompson's construction):**
- Build $(0+1)^*$: start state $s$ with $\\varepsilon$-transitions to a loop choice of $0$ or $1$ back to $s$, and $\\varepsilon$ exit to $q_1$.
- Concatenate $1$ then $1$: $q_1 \\xrightarrow{1} q_2 \\xrightarrow{1} q_3$ (accepting).

Simplified transitions for the $\\varepsilon$-NFA:
- $s \\xrightarrow{\\varepsilon} q_0, q_1$; $q_0 \\xrightarrow{0, 1} q_0$; $q_0 \\xrightarrow{\\varepsilon} q_1$; $q_1 \\xrightarrow{1} q_2 \\xrightarrow{1} q_3$ ($*q_3$).

**Step 2: Equivalent DFA (subset construction):**
- $A = \\{s, q_0, q_1\\}$ (no trailing \`1\`): on \`0\` $\\to A$; on \`1\` $\\to \\{s, q_0, q_1, q_2\\} = B$.
- $B = \\{s, q_0, q_1, q_2\\}$ (ends in \`1\`): on \`0\` $\\to A$; on \`1\` $\\to \\{s, q_0, q_1, q_2, q_3\\} = *C$.
- $*C = \\{s, q_0, q_1, q_2, q_3\\}$ (ends in \`11\`): on \`0\` $\\to A$; on \`1\` $\\to C$.

| State | 0 | 1 |
| :--- | :---: | :---: |
| $\\to A$ | $A$ | $B$ |
| $B$ | $A$ | $C$ |
| $*C$ | $A$ | $C$ |`,

  "toc-2025-1a": `From the NFA diagram:
- $\\to q_0$: on $a \\to \\{q_0\\}$; on $b \\to \\{q_0, q_1\\}$
- $q_1$: on $a \\to \\emptyset$; on $b \\to \\{q_2\\}$
- $*q_2$: on $a, b \\to \\emptyset$

**DFA (subset construction):**
- $A = \\{q_0\\}$: on $a \\to A$; on $b \\to \\{q_0, q_1\\} = B$.
- $B = \\{q_0, q_1\\}$: on $a \\to A$; on $b \\to \\{q_0, q_1, q_2\\} = *C$.
- $*C = \\{q_0, q_1, q_2\\}$: on $a \\to A$; on $b \\to C$.

| State | Subset | $a$ | $b$ |
| :--- | :--- | :---: | :---: |
| $\\to A$ | $\\{q_0\\}$ | $A$ | $B$ |
| $B$ | $\\{q_0, q_1\\}$ | $A$ | $C$ |
| $*C$ | $\\{q_0, q_1, q_2\\}$ | $A$ | $C$ |

**Regular expression:** $(a + b)^*bb$ *(all strings over $\\{a, b\\}$ ending in \`bb\`)*.`,

  "toc-2024-1b": `Look at the transitions:
- On \`0\`, both $A$ and $B$ go back to $A$ (resets).
- On \`1\`, $A \\to B$ (accept) and $B \\to A$ (reject).

So the DFA accepts **all binary strings that end with an odd number of consecutive \`1\`s** (equivalently: strings ending in \`1\`, where the trailing run of \`1\`s has odd length).`,

  "toc-2023-3a": `Two states $p$ and $q$ in a DFA are **equivalent** ($p \\equiv q$) if for every input string $w \\in \\Sigma^*$, $\\hat{\\delta}(p, w)$ and $\\hat{\\delta}(q, w)$ are **either both accepting or both non-accepting**.

We find them with the **table-filling algorithm**:
1. Mark every pair $(p, q)$ where one is accepting and the other is not.
2. Repeat: mark any unmarked pair $(p, q)$ if for some symbol $a$, the pair $(\\delta(p, a), \\delta(q, a))$ is already marked.
3. Any pairs left **unmarked** at the end are equivalent.`,

  "toc-2023-3b": `From the DFA diagram:
| State | 0 | 1 |
| :--- | :---: | :---: |
| $\\to a$ | $b$ | $c$ |
| $b$ | $a$ | $d$ |
| $*c$ | $e$ | $f$ |
| $*d$ | $e$ | $f$ |
| $*e$ | $e$ | $f$ |
| $f$ | $f$ | $f$ |

**(i) Table-filling (distinguishabilities):**
- **Base step (accept vs. non-accept):** mark pairs pairing $\\{c, d, e\\}$ with $\\{a, b, f\\}$.
- **Next step:**
  - $(a, b)$: on \`0\` $\\to (b, a)$, on \`1\` $\\to (c, d)$ (both accepting, unmarked) $\\implies$ **never marked ($a \\equiv b$)**.
  - $(a, f)$: on \`1\` $\\to (c, f)$ (marked) $\\implies$ mark $(a, f)$. Same for $(b, f)$.
  - $(c, d)$, $(c, e)$, $(d, e)$: all map \`0\`$\\to e$ and \`1\`$\\to f$ $\\implies$ **never marked ($c \\equiv d \\equiv e$)**.

**(ii) Minimized DFA** (merge $\\{a, b\\} = A$, $\\{c, d, e\\} = *B$, $\\{f\\} = C$):
| State | 0 | 1 |
| :--- | :---: | :---: |
| $\\to A = \\{a,b\\}$ | $A$ | $B$ |
| $*B = \\{c,d,e\\}$ | $B$ | $C$ |
| $C = \\{f\\}$ | $C$ | $C$ |`,

  "toc-2024-2a": `From the diagram:
| State | $a$ | $b$ |
| :--- | :---: | :---: |
| $\\to 1$ | $2$ | $4$ |
| $*2$ | $3$ | $6$ |
| $3$ | $2$ | $4$ |
| $*4$ | $6$ | $5$ |
| $5$ | $2$ | $4$ |
| $6$ | $6$ | $6$ |

**Table-filling:**
- Base step: mark all pairs separating accepting $\\{2, 4\\}$ from non-accepting $\\{1, 3, 5, 6\\}$.
- Check unmarked pairs:
  - $(1, 3)$: on $a \\to (2, 2)$, on $b \\to (4, 4)$ $\\implies$ **equivalent**.
  - $(1, 5)$: on $a \\to (2, 2)$, on $b \\to (4, 4)$ $\\implies$ **equivalent**.
  - $(3, 5)$: on $a \\to (2, 2)$, on $b \\to (4, 4)$ $\\implies$ **equivalent**.
  - $(1, 6)$, $(3, 6)$, $(5, 6)$: on $a$ map to $(2, 6)$ which is marked $\\implies$ **all marked**.
  - $(2, 4)$: on $a \\to (3, 6)$ (marked) $\\implies$ **marked**.

**Minimized DFA** (4 states: $A=\\{1,3,5\\}$, $*B=\\{2\\}$, $*C=\\{4\\}$, $D=\\{6\\}$):
| State | $a$ | $b$ |
| :--- | :---: | :---: |
| $\\to A$ | $B$ | $C$ |
| $*B$ | $A$ | $D$ |
| $*C$ | $D$ | $A$ |
| $D$ | $D$ | $D$ |`,

  "toc-2025-3b": `**Equivalence of states:** Two states $p, q$ are equivalent if for every string $w$, $\\hat{\\delta}(p, w)$ and $\\hat{\\delta}(q, w)$ agree on acceptance (both accept or both reject).

**(i) Table-filling:**
Accepting state: $\\{D\\}$.
- Base step: mark all pairs $(X, D)$ for $X \\neq D$.
- Next passes:
  - $(A, E)$: on \`0\` $\\to (B, D)$ (marked) $\\implies$ mark.
  - $(B, F)$: on \`0\` $\\to (A, G)$, on \`1\` $\\to (C, E)$ — check $(A, G)$: on \`0\` $\\to (B, F)$, on \`1\` $\\to (A, G)$ (stays unmarked!).
  - Check $(C, G)$: on \`0\` $\\to (D, F)$ (marked) $\\implies$ mark.
  - Check $(E, H)$: on \`0\` $\\to (D, G)$ (marked) $\\implies$ mark.
  - Check $(B, H)$: on \`0\` $\\to (A, G)$, on \`1\` $\\to (C, D)$ (marked) $\\implies$ mark.
  - Check $(C, E)$: on \`0\` $\\to (D, D)$, on \`1\` $\\to (B, F)$ $\\implies$ stays unmarked with $(B, F)$ and $(A, G)$!
  - *(Note: state \`C\` is reachable from \`A\` via \`01\`. State \`H\` has no incoming edges — unreachable! If we remove unreachable state \`H\`, the table gives exact equivalence classes: $\\{A, G\\}$, $\\{B, F\\}$, $\\{C, E\\}$, $\\{D\\}$.)*

**(ii) Minimized DFA** (removing unreachable $H$, merging $\\{A,G\\}, \\{B,F\\}, \\{C,E\\}, \\{D\\}$):
| State | 0 | 1 |
| :--- | :---: | :---: |
| $\\to \\{A, G\\}$ | $\\{B, F\\}$ | $\\{A, G\\}$ |
| $\\{B, F\\}$ | $\\{A, G\\}$ | $\\{C, E\\}$ |
| $\\{C, E\\}$ | $\\{D\\}$ | $\\{B, F\\}$ |
| $*\\{D\\}$ | $\\{D\\}$ | $\\{A, G\\}$ |`,

  "toc-2024-7a": `States represent the **total money inserted so far** (in Tk.), using input alphabet $\\Sigma = \\{5, 10\\}$:
- $\\to S_0$: Tk. 0 (start)
- $S_5$: Tk. 5
- $S_{10}$: Tk. 10
- $*S_{15}$: Tk. 15 — **dispense Coffee**, then return to $S_0$
- $*S_{20}$: Tk. 20 — **dispense Cookie**, then return to $S_0$
- $*S_{25}$: Tk. 25 — **dispense Coke**, then return to $S_0$

| State | Insert Tk. 5 | Insert Tk. 10 | Action |
| :--- | :---: | :---: | :--- |
| $\\to S_0$ | $S_5$ | $S_{10}$ | Wait |
| $S_5$ | $S_{10}$ | $S_{15}$ | Wait |
| $S_{10}$ | $S_{15}$ | $S_{20}$ | Wait |
| $*S_{15}$ | $S_{20}$ | $S_{25}$ | Dispense Coffee $\\to S_0$ |
| $*S_{20}$ | $S_{25}$ | *(reject/refund)* | Dispense Cookie $\\to S_0$ |
| $*S_{25}$ | *(reject/refund)* | *(reject/refund)* | Dispense Coke $\\to S_0$ |

*(Note: From $S_{15}$ or $S_{20}$, if the user inserts more coins instead of pressing dispense, it moves to $S_{20}$/$S_{25}$ for Cookie/Coke; after dispensing any item, an $\\varepsilon$/reset transition returns to $S_0$.)*`,

  "toc-2024-3b": `Applications of DFA and NFA:
1. **Lexical analysis (compilers):** Scanning source code into tokens (identifiers, keywords, numbers).
2. **Text / pattern search:** Matching patterns efficiently inside editors, \`grep\`, and firewalls.
3. **Protocol & hardware design:** Modeling TCP states, vending machines, traffic lights, and digital circuits.
4. **Input validation:** Checking emails, phone numbers, dates, and URLs via regex engines.
5. **Natural language processing:** Spell checking, dictionary lookup, and tokenization.`,

  "toc-2023-2d": `The **language of a DFA** $M = (Q, \\Sigma, \\delta, q_0, F)$, written $L(M)$, is the set of **all strings over $\\Sigma$** that take the DFA from its start state $q_0$ to one of its accepting states in $F$:
$$L(M) = \\{ w \\in \\Sigma^* \\mid \\hat{\\delta}(q_0, w) \\in F \\}$$`,

  "toc-2024-3d": `The **language of an NFA** $N = (Q, \\Sigma, \\delta, q_0, F)$, written $L(N)$, is the set of all strings $w \\in \\Sigma^*$ for which **at least one** computation path starting at $q_0$ ends in an accepting state in $F$:
$$L(N) = \\{ w \\in \\Sigma^* \\mid \\hat{\\delta}(q_0, w) \\cap F \\neq \\emptyset \\}$$`,

  "toc-2026-mid-1b-re-enfa": `Use **Thompson's construction** to build $\\varepsilon$-NFAs for the two branches and join them with a union start/accept state:

1. **Branch 1 — $(0+1)^*$:**
   - Start $a_0 \\xrightarrow{\\varepsilon} a_1, a_4$ *(skip for $\\varepsilon$ or enter loop)*.
   - Inside loop: $a_1 \\xrightarrow{\\varepsilon} a_2, a_3$; $a_2 \\xrightarrow{0} a_5$; $a_3 \\xrightarrow{1} a_6$; $a_5, a_6 \\xrightarrow{\\varepsilon} a_7$.
   - Loop back $a_7 \\xrightarrow{\\varepsilon} a_1$ and exit $a_7 \\xrightarrow{\\varepsilon} a_4$.

2. **Branch 2 — $(11+00)^*$:**
   - Start $b_0 \\xrightarrow{\\varepsilon} b_1, b_6$.
   - Top sub-branch ($11$): $b_1 \\xrightarrow{\\varepsilon} b_2 \\xrightarrow{1} b_3 \\xrightarrow{1} b_4 \\xrightarrow{\\varepsilon} b_5$.
   - Bottom sub-branch ($00$): $b_1 \\xrightarrow{\\varepsilon} b_7 \\xrightarrow{0} b_8 \\xrightarrow{0} b_9 \\xrightarrow{\\varepsilon} b_5$.
   - Loop back $b_5 \\xrightarrow{\\varepsilon} b_1$ and exit $b_5 \\xrightarrow{\\varepsilon} b_6$.

3. **Union ($+$):**
   - New start state $S \\xrightarrow{\\varepsilon} a_0$ and $S \\xrightarrow{\\varepsilon} b_0$.
   - Both $a_4$ and $b_6$ have $\\varepsilon$-transitions to a single new accepting state $*F$.

*(Note: Since $(11+00)^* \\subseteq (0+1)^*$, the language is equivalent to $(0+1)^*$, though in the exam you should still draw the full Thompson $\\varepsilon$-NFA above.)*`,

  "toc-2026-mid-1c-nfa-rl": `*(Minor wording note: "regular languages" here means **regular expression**, as handwritten on the paper.)*

Using **state elimination** on the NFA ($1 \\xrightarrow{a} 2$, $2 \\xrightarrow{b} 2$, $2 \\xrightarrow{d} 1$, $2 \\xrightarrow{c} 3$, $3 \\xrightarrow{g} 5$, $1 \\xrightarrow{e} 4$, $4 \\xrightarrow{f} 5$, accepting $*5$):

1. Eliminate state $3$: $2 \\xrightarrow{cg} 5$.
2. Eliminate state $4$: $1 \\xrightarrow{ef} 5$.
3. Eliminate state $2$: loop on $1$ becomes $ab^*d$, and direct path $1 \\to 5$ becomes $ef + ab^*cg$.

**Regular expression:**
$$(ab^*d)^*(ef + ab^*cg)$$`,

  "toc-2023-2a": `From the NFA diagram:
- $1 \\xrightarrow{a} 2$, $2 \\xrightarrow{b} 2$, $2 \\xrightarrow{d} 1$, $2 \\xrightarrow{c} 3$, $3 \\xrightarrow{g} 5$ ($*5$)
- $1 \\xrightarrow{e} 4$, $4 \\xrightarrow{f} 5$

**Eliminate states step by step:**
1. **Eliminate state $3$:** path $2 \\xrightarrow{c} 3 \\xrightarrow{g} 5$ becomes $2 \\xrightarrow{cg} 5$.
2. **Eliminate state $4$:** path $1 \\xrightarrow{e} 4 \\xrightarrow{f} 5$ becomes $1 \\xrightarrow{ef} 5$.
3. **Eliminate state $2$:**
   - Loop on $1$: $1 \\xrightarrow{a} 2 \\xrightarrow{b^*} 2 \\xrightarrow{d} 1 \\implies ab^*d$.
   - Path $1 \\to 5$: $(ef) + (ab^*cg)$.
4. Combine loop on $1$ with path $1 \\to 5$:

**Regular expression:**
$$(ab^*d)^*(ef + ab^*cg)$$`,

  "toc-2024-3a": `Transitions: $q_1 \\xrightarrow{0} q_2$, $q_1 \\xrightarrow{1} q_1$, $q_2 \\xrightarrow{0} q_3$, $q_2 \\xrightarrow{1} q_1$, $q_3 \\xrightarrow{0} q_3$, $q_3 \\xrightarrow{1} q_2$ ($*q_3$).

**Eliminate $q_2$ first:**
- Loop on $q_1$: $1 + 01$
- $q_1 \\to q_3$: $00$
- $q_3 \\to q_1$: $11$
- Loop on $q_3$: $0 + 10$

Now only $q_1$ (start) and $*q_3$ (accept) remain. Using the standard formula $R = R_{11}^* R_{13} (R_{33} + R_{31} R_{11}^* R_{13})^*$:
$$(1 + 01)^* 00 \\left((0 + 10) + 11(1 + 01)^* 00\\right)^*$$`,

  "toc-2025-2a": `Same DFA as 2024 Q3(a) (just renamed $q_1, q_2, q_3 \\to Q1, Q2, Q3$). Eliminating $Q2$ gives:
- $R_{11} = 1 + 01$, $R_{13} = 00$, $R_{31} = 11$, $R_{33} = 0 + 10$.

**Regular expression:**
$$(1 + 01)^* 00 \\left((0 + 10) + 11(1 + 01)^* 00\\right)^*$$`,

  "toc-2023-7c": `Reading each automaton directly from left to right:
- **(a)** Loops $b^*$ on state 1, then $a$, loop $a^*$ on state 2, then $a$, loop $b^*$ on state 3, then $a$ to accept:
  $$b^* a a^* a b^* a = b^* a^+ a b^* a$$
- **(b)** Accepting state is the start state (only $\\varepsilon$ is accepted, every transition leads to a dead/non-accepting state):
  $$\\varepsilon$$
- **(c)** Loop $a^*$ on start state, then $b$ to reach the single accepting state (any further $a$ or $b$ leaves it forever):
  $$a^* b$$`,

  "toc-2025-3c": `We need **even** number of $a$'s and **odd** number of $b$'s.

Build the 4-state DFA for parity $(n_a \\bmod 2, n_b \\bmod 2)$: start $EE$, accept $EO$.
One clean regular expression is:
$$\\big(aa + bb + (ab + ba)(aa + bb)^*(ab + ba)\\big)^* \\cdot \\big(b + (ab + ba)(aa + bb)^*a\\big)$$
*(You can also derive it by state elimination from the 4-state parity DFA — any equivalent RE is full credit.)*`,

  "toc-2024-2c": `A simple regex for a valid HTTP/HTTPS URL:
$$\\texttt{https?://(www\\.)?[a-zA-Z0-9-]+(\\.[a-zA-Z]{2,})+(/[a-zA-Z0-9\\-._~:/?\\#\\[\\]@!\\$&'()*+,;=]*)?}$$

*(In pure TOC notation, you can define $L = [a\\text{-}z]$, $D = [0\\text{-}9]$, and write $(\\text{http}(\\varepsilon + s)\\text{://})(L+D)^+(.(L+D)^+)^+(/ (L+D)^* )^*$.)*`,

  "toc-2023-2b": `*(Small typo in paper: \`Assume P = {0, 1}\` means $\\Sigma = \\{0, 1\\}$.)*

- **(i) $0^*10^*10^*10^*$:**
  - Three strings: \`111\`, \`010101\`, \`10110\`.
  - Description: All binary strings with **exactly three \`1\`s**.
- **(ii) $0^*(100^*)^*1^*$:**
  - Three strings: $\\varepsilon$, \`01001\`, \`1011\`.
  - Description: Binary strings where, after optional leading \`0\`s, every \`1\` except trailing \`1\`s is followed by at least one \`0\` (equivalently: strings that do **not** contain \`110\`).`,

  "toc-2023-2c": `For IIT DU BSSE 14th batch email (format like \`bsse1401@iit.du.ac.bd\` through \`bsse1499@iit.du.ac.bd\`):
$$\\text{bsse14}(0[1\\text{-}9] + [1\\text{-}9][0\\text{-}9])@\\text{iit.du.ac.bd}$$
*(Adjust the exact roll range of your batch if needed, e.g., \`0[1-9]|[1-5][0-9]|60\` for 60 students.)*`,

  "toc-2024-3c": `For IIT DU BSSE 15th batch email (e.g., \`bsse1501@iit.du.ac.bd\`):
$$\\text{bsse15}(0[1\\text{-}9] + [1\\text{-}5][0\\text{-}9] + 60)@\\text{iit.du.ac.bd}$$
*(Use your batch's exact roll range if larger or smaller.)*`,

  "toc-2025-2c": `For IIT DU BSSE 16th batch roll number (e.g., \`1601\`–\`1660\` or \`BSSE-1601\`):
$$\\text{16}(0[1\\text{-}9] + [1\\text{-}5][0\\text{-}9] + 60)$$
*(If your department writes \`BSSE16XX\`, just prepend \`BSSE\`.)*`,

  "toc-2025-2d": `Regular expression: $(1 + \\varepsilon)(00^*1)^*0$.
- Starts optionally with a \`1\`.
- Repeats chunks of \`0\` (one or more) followed by a single \`1\`.
- Ends with a \`0\`.

**English description:** All binary strings that **end with \`0\` and contain no consecutive \`11\`s** (i.e. every \`1\` is separated by at least one \`0\`).`,

  "toc-2025-4a": `$$L(a^* \\cdot (a + b)) = \\{ a^n \\mid n \\ge 1 \\} \\cup \\{ a^n b \\mid n \\ge 0 \\}$$
*(All strings of zero or more \`a\`s followed by either a single \`a\` or a single \`b\`.)*`,

  "toc-2025-7a": `**True** — $(R \\cdot S^*)^* = (R + S)^*$? **WAIT — let's check carefully!**
- String $S$ alone is in $(R + S)^*$, because $(R + S)^*$ can pick $S$ without ever picking $R$.
- In $(R \\cdot S^*)^*$, every repetition **must start with $R$**! So if $S$ is not in $R^*$, the string $S$ is **NOT** in $(R \\cdot S^*)^*$!

**Therefore, the law is FALSE in general.**
- **Counterexample:** Let $R = a$, $S = b$.
  - String \`b\` is in $L((a + b)^*)$.
  - String \`b\` is **not** in $L((ab^*)^*)$ (every non-empty string there must start with \`a\`).
- Following the hint: the minimized DFA for $(ab^*)^*$ accepts $\\varepsilon$ and strings starting with \`a\`, whereas the minimized DFA for $(a+b)^*$ accepts *all* strings over $\\{a, b\\}$ — clearly not equivalent.`,

  "toc-2023-3d": `Applications of regular expressions:
1. **Input validation** (emails, passwords, phone numbers, URLs).
2. **Search & replace** in text editors, IDEs, and CLI tools (\`grep\`, \`sed\`).
3. **Lexical analysis** in compilers and syntax highlighters.
4. **Log parsing & data extraction** (extracting IPs, dates, error codes).
5. **URL routing and firewall/WAF rules** in web apps and networking.`,

  "toc-2026-mid-2a": `**Pumping Lemma (for Regular Languages):**
If $L$ is regular, there exists a pumping length $p \\ge 1$ such that any string $s \\in L$ with $|s| \\ge p$ can be split as $s = xyz$ where:
1. $|xy| \\le p$
2. $|y| \\ge 1$
3. $xy^iz \\in L$ for all $i \\ge 0$.

**Proof that $L = \\{0^n 1 0^n \\mid n \\ge 1\\}$ is not regular:**
1. Assume $L$ is regular with pumping length $p$.
2. Pick $s = 0^p 1 0^p \\in L$ (length $2p + 1 \\ge p$).
3. Since $|xy| \\le p$, $y$ consists **only of \`0\`s from the left side** ($y = 0^k$ with $k \\ge 1$).
4. Pump up with $i = 2$: $xy^2z = 0^{p+k} 1 0^p$.
5. Since $k \\ge 1$, the left side has more \`0\`s than the right side, so $xy^2z \\notin L$ — contradiction!

Hence $L$ is **not regular**.`,

  "toc-2023-3c": `*(Minor wording note: the paper says "pumping lemma theorem for regular expression" — it means **regular language**.)*

**Pumping Lemma:** Same 3 conditions as standard ($|xy| \\le p$, $|y| \\ge 1$, $xy^iz \\in L$ for all $i \\ge 0$).

**Proof that $L = \\{0^n 1^{2n} \\mid n > 1\\}$ is not regular:**
1. Assume $L$ is regular with pumping length $p$.
2. Pick $s = 0^{p+1} 1^{2(p+1)} \\in L$ (note $p+1 > 1$).
3. Since $|xy| \\le p$, $y = 0^k$ with $k \\ge 1$.
4. Pump with $i = 2$: $xy^2z = 0^{p+1+k} 1^{2(p+1)}$.
5. Now the number of \`1\`s is not double the number of \`0\`s, so $xy^2z \\notin L$ — contradiction!

Hence $L$ is **not regular**.`,

  "toc-2024-2b": `1. Assume $L = \\{a^n b^n \\mid n \\neq 0\\}$ is regular with pumping length $p$.
2. Pick $s = a^p b^p \\in L$ ($|s| = 2p \\ge p$).
3. Since $|xy| \\le p$, $y$ lies completely inside $a^p$, so $y = a^k$ with $k \\ge 1$.
4. Pump with $i = 2$: $xy^2z = a^{p+k} b^p$.
5. Since $p + k \\neq p$, $xy^2z \\notin L$ — contradiction!

Hence $L$ is **not regular**.`,

  "toc-2025-3a": `**Pumping Lemma:** If $L$ is regular, there is a $p \\ge 1$ such that every $s \\in L$ with $|s| \\ge p$ splits as $s = xyz$ with $|xy| \\le p$, $|y| \\ge 1$, and $xy^iz \\in L$ for all $i \\ge 0$.

**Is $L = \\{0^n 1 0^n \\mid n \\ge 1\\}$ regular?** **No.**
- Assume regular with pumping length $p$, choose $s = 0^p 1 0^p \\in L$.
- Because $|xy| \\le p$, $y = 0^k$ ($k \\ge 1$) inside the first block of \`0\`s.
- For $i = 2$, $xy^2z = 0^{p+k} 1 0^p \\notin L$ — contradiction!`,

  "toc-2023-4c": `**Proof using the CFL Pumping Lemma** that $L = \\{a^i b^j c^k \\mid i < j < k\\}$ is not context-free:

1. Assume $L$ is a CFL with pumping length $p$.
2. Choose $s = a^p b^{p+1} c^{p+2} \\in L$.
3. Write $s = uvwxy$ with $|vwx| \\le p$ and $|vx| \\ge 1$.
4. Because $|vwx| \\le p$, the substring $vwx$ can contain **at most two** of the three letters $\\{a, b, c\\}$ (cannot touch both $a$'s and $c$'s).
5. **Case 1 ($vwx$ has no $a$'s):** Pump **down** ($i = 0$). Either $b$ or $c$ decreases (or both), breaking $i < j < k$ (since $j$ becomes $\\le p$ or $k$ becomes $\\le p+1$).
6. **Case 2 ($vwx$ has no $c$'s):** Pump **up** ($i = 2$). Either $a$ or $b$ increases (or both), breaking $i < j < k$ (since $a$ can reach $b$, or $b$ can reach $c$).
   - *(Subcase: if $v, x$ contain only $a$'s, $a$ increases to $\\ge p+1 \\ge j$. If only $b$'s, $b$ increases to $\\ge p+2 = k$. If both $a$ and $b$, $i = 2$ increases $a$ and $b$ while $c$ stays $p+2$, breaking $j < k$.)*

In every case we leave $L$ — contradiction! So $L$ is **not context-free**.`,

  "toc-2025-7b": `**Closure properties** say that when you apply an operation to regular language(s), the result is **always still a regular language**.

**Principal closure properties (all closed for regular languages):**
1. **Union:** $L_1 \\cup L_2$
2. **Concatenation:** $L_1 \\cdot L_2$
3. **Kleene star:** $L^*$
4. **Intersection:** $L_1 \\cap L_2$
5. **Complement:** $\\overline{L} = \\Sigma^* - L$
6. **Difference:** $L_1 - L_2$
7. **Reversal:** $L^R$
8. **Homomorphism & inverse homomorphism.**`,

  "toc-2023-4b": `All binary strings containing at least two occurrences of \`101\` (note: overlapping like \`10101\` counts as two!).

$$S \\to A \\, 101 \\, A \\, 101 \\, A \\mid A \\, 10101 \\, A$$
$$A \\to 0A \\mid 1A \\mid \\varepsilon$$`,

  "toc-2023-4d": `Grammar: $S \\to A1B$, $A \\to 0A \\mid \\varepsilon$, $B \\to 0B \\mid 1B \\mid \\varepsilon$.
Target string: \`00101\`.

**Leftmost derivation (always expand leftmost variable):**
$$S \\Rightarrow A1B \\Rightarrow 0A1B \\Rightarrow 00A1B \\Rightarrow 001B \\Rightarrow 0010B \\Rightarrow 00101B \\Rightarrow 00101$$

**Rightmost derivation (always expand rightmost variable):**
$$S \\Rightarrow A1B \\Rightarrow A10B \\Rightarrow A101B \\Rightarrow A101 \\Rightarrow 0A101 \\Rightarrow 00A101 \\Rightarrow 00101$$`,

  "toc-2025-4b": `**CFG for $0^*1(1+0)^*$:**
$$S \\to A1B$$
$$A \\to 0A \\mid \\varepsilon$$
$$B \\to 0B \\mid 1B \\mid \\varepsilon$$

**Leftmost derivation of \`00101\`:**
$$S \\Rightarrow A1B \\Rightarrow 0A1B \\Rightarrow 00A1B \\Rightarrow 001B \\Rightarrow 0010B \\Rightarrow 00101B \\Rightarrow 00101$$

**Rightmost derivation of \`00101\`:**
$$S \\Rightarrow A1B \\Rightarrow A10B \\Rightarrow A101B \\Rightarrow A101 \\Rightarrow 0A101 \\Rightarrow 00A101 \\Rightarrow 00101$$`,

  "toc-2023-7b": `**Is it ambiguous?** **Yes.**
Take the string \`ab\`. It has two different leftmost derivations:
1. $S \\Rightarrow AB \\Rightarrow abAB \\Rightarrow abB \\Rightarrow ab$ *(from $A$)*
2. $S \\Rightarrow AB \\Rightarrow B \\Rightarrow abB \\Rightarrow ab$ *(from $B$)*

Since \`ab\` has two distinct parse trees, the grammar is **ambiguous**.

**Is the language inherently ambiguous?** **No.**
The language is simply $L = \\{a, ab\\}^* \\{b, ab\\}^*$, which is a **regular language**! Every regular language has an unambiguous (even deterministic) grammar, so it is **not** inherently ambiguous.`,

  "toc-2025-4c": `**Proof of ambiguity:** The string \`a+a·a\` (or \`0+1+0\`) has two different parse trees:
1. $S \\Rightarrow S + S \\Rightarrow a + S \\Rightarrow a + S \\cdot S \\Rightarrow a + a \\cdot a$
2. $S \\Rightarrow S \\cdot S \\Rightarrow S + S \\cdot S \\Rightarrow a + a \\cdot a$

**Unambiguous grammar** (precedence: \`*\` highest, then \`·\`, then \`+\`, left-associative):
$$S \\to S + T \\mid T$$
$$T \\to T \\cdot F \\mid F$$
$$F \\to F^* \\mid P$$
$$P \\to (S) \\mid 0 \\mid 1 \\mid a \\mid c$$`,

  "toc-2023-4a": `- **(i) Sentential form:** Any string of terminals and/or variables derived from the start symbol $S$ in zero or more steps ($S \\Rightarrow^* \\alpha$).
- **(ii) Ambiguous grammar:** A CFG where at least one string in $L(G)$ has **two or more distinct parse trees** (or two different leftmost derivations).
- **(iii) Yield of a parse tree:** The string of terminal symbols read from the **leaves of the parse tree from left to right**.`,

  "toc-2024-7b": `- **(i) Context-Free Grammar (CFG):** A 4-tuple $G = (V, T, P, S)$ where every production has a single variable on the left side ($A \\to \\alpha$).
- **(ii) Ambiguous Grammar:** A CFG in which some string has two or more distinct parse trees (or leftmost derivations).
- **(iii) Normal Form:** A restricted, standardized form of CFG (like CNF or GNF) that keeps the same language while making algorithms like parsing easier.
- **(iv) Sentential Form:** Any string of variables and terminals reachable from the start symbol $S$ ($S \\Rightarrow^* \\alpha$).`,

  "toc-2025-4d": `**Chomsky Normal Form (CNF):** A CFG where every production is of the form $A \\to BC$ (two variables) or $A \\to a$ (one terminal). *(Only $S \\to \\varepsilon$ is allowed if $\\varepsilon \\in L(G)$.)*

Given: $S \\to ASB \\mid \\varepsilon$, $A \\to aAS \\mid a$, $B \\to SbS \\mid A \\mid bb$.

1. **Eliminate $\\varepsilon$-productions:** Nullable = $\\{S\\}$.
   - $S \\to ASB \\mid AB$ *(add $S_0 \\to S \\mid \\varepsilon$ to keep $\\varepsilon$)*
   - $A \\to aAS \\mid aA \\mid a$
   - $B \\to SbS \\mid bS \\mid Sb \\mid b \\mid A \\mid bb$
2. **Eliminate unit productions** ($B \\to A$):
   - $B \\to SbS \\mid bS \\mid Sb \\mid b \\mid bb \\mid aAS \\mid aA \\mid a$
3. **Replace terminals in long rules & break length $> 2$:** Let $C_a \\to a$, $C_b \\to b$:
   - $S_0 \\to S \\mid \\varepsilon$ *(if keeping $\\varepsilon$)*
   - $S \\to AX_1 \\mid AB$, $X_1 \\to SB$
   - $A \\to C_a X_2 \\mid C_a A \\mid a$, $X_2 \\to AS$
   - $B \\to SX_3 \\mid C_b S \\mid SC_b \\mid b \\mid C_b C_b \\mid C_a X_2 \\mid C_a A \\mid a$, $X_3 \\to C_b S$
   - $C_a \\to a$, $C_b \\to b$.`,

  "toc-2023-6b": `Given: $S \\to ASA \\mid \\varepsilon$, $A \\to aAS \\mid a$, $B \\to SbS \\mid A \\mid bb$.

**(i) Useless symbols:** Variable **$B$ is unreachable** from start symbol $S$! Eliminate $B$ and its rules.
Left with: $S \\to ASA \\mid \\varepsilon$, $A \\to aAS \\mid a$.

**(ii) Eliminate $\\varepsilon$-productions:** Nullable = $\\{S\\}$.
- $S \\to ASA \\mid AA$
- $A \\to aAS \\mid aA \\mid a$
*(If keeping $\\varepsilon \\in L(G)$, add new start $S_0 \\to S \\mid \\varepsilon$.)*

**(iii) Eliminate unit productions:** There are **no** unit productions left.

**(iv) Put into CNF:** Let $C_a \\to a$, $X_1 \\to SA$, $X_2 \\to AS$:
- $S \\to AX_1 \\mid AA$
- $A \\to C_a X_2 \\mid C_a A \\mid a$
- $C_a \\to a$, $X_1 \\to SA$, $X_2 \\to AS$`,

  "toc-2025-6b": `Given: $S \\to ASA \\mid \\varepsilon$, $A \\to bAS \\mid b$, $B \\to ScS \\mid A \\mid cc$.

**(i) Useless symbols:** **$B$ is unreachable** from $S$. Eliminate $B$.
Left with: $S \\to ASA \\mid \\varepsilon$, $A \\to bAS \\mid b$.

**(ii) Eliminate $\\varepsilon$-productions:** Nullable = $\\{S\\}$.
- $S \\to ASA \\mid AA$
- $A \\to bAS \\mid bA \\mid b$

**(iii) Unit productions:** None.

**(iv) CNF:** Let $C_b \\to b$, $X_1 \\to SA$, $X_2 \\to AS$:
- $S \\to AX_1 \\mid AA$
- $A \\to C_b X_2 \\mid C_b A \\mid b$
- $C_b \\to b$, $X_1 \\to SA$, $X_2 \\to AS$`,

  "toc-2023-6c": `String: \`abbaba\` (length 6). Build the CYK table bottom-up (row = substring length):

| Length | Substrings & variables |
| :---: | :--- |
| **6** | \`abbaba\`: **$\\{A, C, S\\}$** |
| **5** | \`abbab\`: $\\{B\\}$ · \`bbaba\`: $\\{B\\}$ |
| **4** | \`abba\`: $\\emptyset$ · \`bbab\`: $\\{C, S\\}$ · \`baba\`: $\\{B\\}$ |
| **3** | \`abb\`: $\\emptyset$ · \`bba\`: $\\{A\\}$ · \`bab\`: $\\{C, S\\}$ · \`aba\`: $\\{B\\}$ |
| **2** | \`ab\`: $\\{C, S\\}$ · \`bb\`: $\\emptyset$ · \`ba\`: $\\{A, S\\}$ · \`ab\`: $\\{C, S\\}$ · \`ba\`: $\\{A, S\\}$ |
| **1** | \`a\`: $\\{A, C\\}$ · \`b\`: $\\{B\\}$ · \`b\`: $\\{B\\}$ · \`a\`: $\\{A, C\\}$ · \`b\`: $\\{B\\}$ · \`a\`: $\\{A, C\\}$ |

Since **$S \\in T[1, 6]$**, **yes**, \`abbaba\` **is in $L(G)$**.`,

  "toc-2024-6c": `Exact same grammar and string (\`abbaba\`) as 2023 Q6(c):

| Length | Variables per cell |
| :---: | :--- |
| **6** | **$\\{A, C, S\\}$** |
| **5** | $\\{B\\}$ · $\\{B\\}$ |
| **4** | $\\emptyset$ · $\\{C, S\\}$ · $\\{B\\}$ |
| **3** | $\\emptyset$ · $\\{A\\}$ · $\\{C, S\\}$ · $\\{B\\}$ |
| **2** | $\\{C, S\\}$ · $\\emptyset$ · $\\{A, S\\}$ · $\\{C, S\\}$ · $\\{A, S\\}$ |
| **1** | $\\{A, C\\}$ · $\\{B\\}$ · $\\{B\\}$ · $\\{A, C\\}$ · $\\{B\\}$ · $\\{A, C\\}$ |

Since **$S \\in T[1, 6]$**, **yes**, \`abbaba\` **is in $L(G)$**.`,

  "toc-2025-6c": `Same structure with variable $B$ renamed to $D$:

| Length | Variables per cell |
| :---: | :--- |
| **6** | **$\\{A, C, S\\}$** |
| **5** | $\\{D\\}$ · $\\{D\\}$ |
| **4** | $\\emptyset$ · $\\{C, S\\}$ · $\\{D\\}$ |
| **3** | $\\emptyset$ · $\\{A\\}$ · $\\{C, S\\}$ · $\\{D\\}$ |
| **2** | $\\{C, S\\}$ · $\\emptyset$ · $\\{A, S\\}$ · $\\{C, S\\}$ · $\\{A, S\\}$ |
| **1** | $\\{A, C\\}$ · $\\{D\\}$ · $\\{D\\}$ · $\\{A, C\\}$ · $\\{D\\}$ · $\\{A, C\\}$ |

Since **$S \\in T[1, 6]$**, **yes**, \`abbaba\` **is in $L(G)$**.

**Running time of CYK:** **$O(n^3 |G|)$** (or $O(n^3)$ for a fixed grammar), where $n$ is the string length.`,

  "toc-2023-5a": `Idea: **push** every \`0\` onto the stack; when \`1\`s start, **pop** one \`0\` per \`1\`. Accept when input ends and stack returns to $Z_0$.

$P = (\\{q_0, q_1, q_2\\}, \\{0, 1\\}, \\{0, Z_0\\}, \\delta, q_0, Z_0, \\{q_2\\})$:
- $\\delta(q_0, 0, Z_0) = \\{(q_0, 0Z_0)\\}$
- $\\delta(q_0, 0, 0) = \\{(q_0, 00)\\}$
- $\\delta(q_0, 1, 0) = \\{(q_1, \\varepsilon)\\}$ *(start matching \`1\`s — ensures $n \\ge 1$!)*
- $\\delta(q_1, 1, 0) = \\{(q_1, \\varepsilon)\\}$
- $\\delta(q_1, \\varepsilon, Z_0) = \\{(q_2, Z_0)\\}$ *(accept)*`,

  "toc-2023-5b": `A PDA can accept a language in two equivalent ways:
1. **By final state:** $L(P) = \\{ w \\in \\Sigma^* \\mid (q_0, w, Z_0) \\vdash^* (q, \\varepsilon, \\alpha) \\text{ for some } q \\in F, \\alpha \\in \\Gamma^* \\}$.
2. **By empty stack:** $N(P) = \\{ w \\in \\Sigma^* \\mid (q_0, w, Z_0) \\vdash^* (q, \\varepsilon, \\varepsilon) \\text{ for some } q \\in Q \\}$.`,

  "toc-2025-5b": `**Applications of PDA:**
- Parsing programming languages (nested parentheses, \`if/else\`, blocks, HTML/XML tags).
- Syntax checking inside compilers.
- Evaluating arithmetic expressions.

**Limitations of PDA:**
- Has only **one stack** (LIFO), so it cannot match two independent counts at once (e.g., cannot recognize $\\{a^n b^n c^n\\}$ or $\\{ww\\}$).
- Cannot access arbitrary positions in its memory like a Turing machine.`,

  "toc-2023-5c": `**Proof (Empty stack $\\implies$ Final state):**
Given $P_N = (Q, \\Sigma, \\Gamma, \\delta_N, q_0, Z_0)$ with $L = N(P_N)$, build $P_F = (Q \\cup \\{p_0, p_f\\}, \\Sigma, \\Gamma \\cup \\{X_0\\}, \\delta_F, p_0, X_0, \\{p_f\\})$ where $p_0, p_f \\notin Q$ and $X_0 \\notin \\Gamma$ is a new bottom-of-stack marker:

1. **New start transition:** $\\delta_F(p_0, \\varepsilon, X_0) = \\{(q_0, Z_0 X_0)\\}$ *(puts $Z_0$ above the marker $X_0$ so we can detect when $P_N$'s stack becomes empty)*.
2. **Copy all moves of $P_N$:** for all $q \\in Q, a \\in \\Sigma \\cup \\{\\varepsilon\\}, Z \\in \\Gamma$, keep $\\delta_F(q, a, Z) = \\delta_N(q, a, Z)$.
3. **Accept when $X_0$ is exposed:** for every $q \\in Q$, add $\\delta_F(q, \\varepsilon, X_0) = \\{(p_f, \\varepsilon)\\}$.

- If $w \\in N(P_N)$, $P_N$ empties its stack, exposing $X_0$, so $P_F$ moves to $p_f$ and accepts $w$.
- Conversely, $P_F$ can only reach $p_f$ when $X_0$ is on top — meaning $P_N$ completely emptied its stack while reading $w$.

Thus $L(P_F) = N(P_N) = L$.`,

  "toc-2023-6a": `Construct a single-state PDA $P = (\\{q\\}, \\Sigma, \\Gamma, \\delta, q, E)$ accepting by **empty stack** (start symbol $E$):

1. **Variable expansions** ($\\delta(q, \\varepsilon, A) = \\{(q, \\alpha)\\}$ for each rule $A \\to \\alpha$):
   - $\\delta(q, \\varepsilon, E) = \\{(q, I),\\; (q, E*E),\\; (q, E+E),\\; (q, (E))\\}$
   - $\\delta(q, \\varepsilon, I) = \\{(q, a),\\; (q, b),\\; (q, Ia),\\; (q, Ib),\\; (q, I0),\\; (q, I1)\\}$
2. **Terminal matching** (pop matching input symbols):
   - For every terminal $t \\in \\{a, b, 0, 1, +, *, (, )\\}$:
     $$\\delta(q, t, t) = \\{(q, \\varepsilon)\\}$$`,

  "toc-2023-7a": `**Turing machine idea for $L = \\{ww^R \\mid w \\in \\{0, 1\\}^*\\}$:**
1. Repeat while unmarked symbols remain:
   - Read the **leftmost unmarked** symbol ($0$ or $1$). Remember it in the state and replace it with \`X\`.
   - Move **right** to the **rightmost unmarked** symbol.
   - If it matches the remembered symbol, replace it with \`X\` and move **left** back to the start.
   - If it does **not** match, **reject**.
2. When all symbols are marked \`X\` (tape has only \`X\`s and blanks), **accept**.
*(Note: for odd-length strings, one unmarked symbol is left with no partner, so reject.)*`,
};
