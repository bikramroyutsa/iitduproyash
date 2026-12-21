export const algorithmsSolutions: Record<string, string> = {
  "algo-2023-1a": `**Algorithm complexity** measures how much **time** (number of basic steps) or **space** (extra memory) an algorithm needs as the input size $n$ grows. We usually write it using asymptotic notation like $O(\\cdot)$, $\\Omega(\\cdot)$, or $\\Theta(\\cdot)$ to ignore machine-specific constants.

**Example:**
- **Linear search** checks elements one by one $\\implies O(n)$ time in the worst case.
- **Binary search** cuts a sorted array in half each step $\\implies O(\\log n)$ time, much faster for large $n$.`,

  "algo-2024-2a": `Because **$O(n^2)$ is an *upper* bound**, not a lower bound!

Saying "at least $O(n^2)$" mixes up the direction of the bound — it literally says "at least *at most* $n^2$," which is satisfied by *every* algorithm (even an $O(1)$ algorithm is $O(n^2)$).

- Correct phrasing for a lower bound: **"at least $\\Omega(n^2)$"** (or just "$\Omega(n^2)$").
- Correct phrasing for an upper bound: **"at most $O(n^2)$"** (or just "$O(n^2)$").`,

  "algo-2025-1a": `Compare both using the Master Theorem / expansion:
1. $T_1(n) = 2T(n/4) + \\sqrt{n}$: here $a = 2, b = 4, f(n) = n^{1/2}$.
   $n^{\\log_b a} = n^{\\log_4 2} = n^{1/2} = \\Theta(f(n))$ → **Case 2** gives **$T_1(n) = \\Theta(\\sqrt{n} \\log n)$**.
2. $T_2(n) = T(n-1) + n$: expands to $n + (n-1) + \\dots + 1 = \\frac{n(n+1)}{2} =$ **$\\Theta(n^2)$**.

Since $\\sqrt{n} \\log n$ grows **much slower** than $n^2$, the **first algorithm** is significantly faster.`,

  "algo-2023-1b": `Use the **Master Theorem** ($T(n) = aT(n/b) + f(n)$):

- **(i) $T(n) = T(9n/10) + n$:**
  $a = 1, b = 10/9, n^{\\log_b a} = n^0 = 1$. Since $f(n) = n = \\Omega(n^{0+\\epsilon})$ (Case 3, and $1 \\cdot (9n/10) \\le cn$ for $c = 9/10 < 1$), **$T(n) = \\Theta(n)$**.

- **(ii) $T(n) = 2T(n/4) + \\sqrt{n}$:**
  $a = 2, b = 4, n^{\\log_4 2} = n^{1/2} = \\sqrt{n} = \\Theta(f(n))$ (Case 2) $\\implies$ **$T(n) = \\Theta(\\sqrt{n} \\log n)$**.`,

  "algo-2025-1b": `Count the recursive calls and loop work:
- Two calls to \`go(n/2)\` and one call to \`go(n/3)\`, plus a loop of $n$ steps:
$$T(n) = 2T(n/2) + T(n/3) + \\Theta(n)$$

Check the sum of branching fractions:
$$\\frac{2}{2} + \\frac{1}{3} = 1 + \\frac{1}{3} = \\frac{4}{3} > 1$$

Because the work **increases geometrically** at each level of the recursion tree (unlike $2T(n/2) + n$), the complexity is **dominated by the leaves** — it is **strictly larger than $\\Theta(n \\log n)$** (specifically **$T(n) = \\Theta(n^c)$** where $2(1/2)^c + (1/3)^c = 1$, i.e. $c \\approx 1.36$).`,

  "algo-2023-1c": `Using the **aggregate method** over a sequence of $n$ operations on an initially empty stack:
- Each object can be pushed at most once, so at most **$n$** \`PUSH\` operations happen.
- Each object can be **popped at most once** (whether by \`POP\` or inside \`MULTIPOP\`). So total pop work across all \`POP\` and \`MULTIPOP\` calls is at most **$n$**.
- Total cost of all $n$ operations $\\le 2n = O(n)$.

**Amortized cost per operation:** $\\dfrac{O(n)}{n} =$ **$O(1)$** for \`PUSH\`, \`POP\`, and \`MULTIPOP\`.`,

  "algo-2024-2c": `By the **accounting (or potential) method** on a stack starting empty:
- Charge **2 credits** for each \`PUSH\` (1 pays for the push, 1 is saved on the item to pay for popping it later).
- Charge **0 credits** for \`POP\` and \`MULTIPOP\` (every popped item spends its own saved 1 credit).

Since total saved credit is always $\\ge 0$, the **amortized cost** is:
- \`PUSH\`: **$O(1)$** (2)
- \`POP\`: **$O(1)$** (0)
- \`MULTIPOP(S, k)\`: **$O(1)$** (0)`,

  "algo-2025-2b": `- **Worst-case cost of one \`Increment(A)\`:** If all $k$ bits are \`1\`, the loop flips all $k$ bits to \`0\`, so **$k = \\Theta(k)$** bit flips (assignments).
- **Amortized analysis (aggregate method):** In $n$ increments starting from \`0\`:
  - Bit \`A[0]\` flips every step: $n$ times.
  - Bit \`A[1]\` flips every 2 steps: $\\lfloor n/2 \\rfloor$ times.
  - Bit \`A[i]\` flips every $2^i$ steps: $\\lfloor n/2^i \\rfloor$ times.
  - Total flips $\\le n \\sum_{i=0}^{k-1} \\frac{1}{2^i} < 2n = O(n)$.
- **Amortized cost per \`Increment\`:** $\\dfrac{2n}{n} =$ **$O(1)$**.`,

  "algo-2025-2c": `| Aspect | Dynamic Programming | Greedy |
| :--- | :--- | :--- |
| **Choices** | Explores **all** subproblem choices and picks the best | Picks the **locally best** choice right now and never reconsiders |
| **Subproblems** | Solves **overlapping** subproblems bottom-up or with memoization | Solves only **one** subproblem after each greedy choice |
| **Optimality** | Guaranteed optimal whenever optimal substructure holds | Only optimal if the **greedy-choice property** holds |
| **Speed** | Usually slower (stores a DP table) | Usually faster, less memory |
| **Example** | 0-1 Knapsack, LCS | Fractional Knapsack, Huffman coding |`,

  "algo-2024-2d": `- **Divide-and-Conquer:** Splits a problem into **independent** (non-overlapping) smaller subproblems, solves them recursively, and combines results (e.g., Merge Sort, Quick Sort).
- **Dynamic Programming:** Splits a problem into **overlapping** subproblems, saves each subproblem's answer in a table/memo so it's solved only once (e.g., LCS, 0-1 Knapsack).
- **Greedy:** Builds the solution step by step, always picking the **locally best** option at the moment without revisiting past choices (e.g., Activity Selection, Prim's MST).`,

  "algo-2024-3a": `Because in **0-1 knapsack**, you must either take an item completely or leave it (no fractions). A greedy choice (like highest value-to-weight ratio) can leave **unusable wasted space** that prevents a better combination.

**Counterexample** (capacity $W = 50$):
- Item 1: $w=10, v=60$ (ratio $6$)
- Item 2: $w=20, v=100$ (ratio $5$)
- Item 3: $w=30, v=120$ (ratio $4$)
- **Greedy** picks Item 1 + Item 2 = weight 30, value **160** (20 space wasted).
- **Optimal** picks Item 2 + Item 3 = weight 50, value **220**.`,

  "algo-2025-3a": `In **0-1 knapsack**, items cannot be split. Picking the highest value/weight ratio greedily can block a pair of items that fills the knapsack more profitably.

*Example:* $W = 50$, items $(10, 60), (20, 100), (30, 120)$ → greedy gives **160** (takes first two), optimal gives **220** (takes last two).`,

  "algo-2023-3c": `This is the classic **Activity Selection** problem (greedy algorithm):

1. **Sort** all $n$ students by their **finish time $f_i$** in ascending order.
2. Select the first student (earliest finish time).
3. For each remaining student $i$ in sorted order:
   - If their start time $s_i \\ge$ finish time of the last selected student, **select** student $i$.
4. Return the selected set.

- **Time complexity:** $O(n \\log n)$ (for sorting) + $O(n)$ (for selection) = **$O(n \\log n)$**.`,

  "algo-2024-5a": `Same **Activity Selection** greedy algorithm:
1. Sort all intervals $(s_i, f_i)$ by **finish time $f_i$** ascending.
2. Pick the interval that finishes earliest.
3. Keep picking the next interval whose start time $s_i \\ge$ the finish time of the last picked interval.

This maximizes the number of students using the HPC machine in **$O(n \\log n)$** time.`,

  "algo-2026-mid1-1b": `**Prefix codes** (prefix-free codes) are binary codes where **no codeword is a prefix of any other codeword**.

**Importance (with example):**
- They are **uniquely decodable without needing any separator** between letters!
- *Example:* If \`A = 0\`, \`B = 01\`, \`C = 1\`, then \`01\` is ambiguous (is it \`AB\` or \`AC\`?).
- With prefix codes \`A = 0\`, \`B = 10\`, \`C = 11\`, the bitstring \`01011\` decodes uniquely as **\`ABC\`**. Huffman coding builds optimal prefix codes for data compression.`,

  "algo-2025-1c": `**(i) Prefix codes:** Variable-length codes where no codeword is the prefix of another — allows unambiguous instant decoding with no separators (e.g., \`A=0, B=10, C=11\`).

**(ii) Huffman coding** for frequencies \`A:3, R:5, I:8, T:8, H:13, O:15, L:21, M:22, G:23\`:
Merge two smallest frequencies repeatedly:
1. \`A(3) + R(5) = AR(8)\`
2. \`I(8) + T(8) = IT(16)\`
3. \`AR(8) + H(13) = ARH(21)\`
4. \`O(15) + IT(16) = OIT(31)\`
5. \`L(21) + ARH(21) = LARH(42)\`
6. \`M(22) + G(23) = MG(45)\`
7. \`OIT(31) + LARH(42) = OITLARH(73)\`
8. \`MG(45) + OITLARH(73) = ROOT(118)\`

*(Assign \`0\` to left, \`1\` to right along each branch — one valid set of Huffman codes:)*
| Char | Freq | Code |
| :---: | :---: | :--- |
| G | 23 | \`01\` |
| M | 22 | \`00\` |
| O | 15 | \`100\` |
| I | 8 | \`1010\` |
| T | 8 | \`1011\` |
| L | 21 | \`110\` |
| H | 13 | \`1111\` |
| A | 3 | \`11100\` |
| R | 5 | \`11101\` |`,

  "algo-2023-3a": `**Memoization** is top-down dynamic programming: you write a normal recursive function and store each computed result in a table/cache so the same subproblem is never solved twice.

**Why memoized can beat iterative in practice:**
The iterative (bottom-up) version computes **every** state in the DP table. The memoized version only computes the subproblems that are **actually reachable / needed** for the final answer, saving time and work when the state space is sparse.`,

  "algo-2025-4a": `**(i) Memoization:** Caching the results of recursive subproblems so each state is computed once. It can beat iterative DP in practice when only a small fraction of all table states are actually needed.

**(ii) Memoized LCS pseudocode:**
\`\`\`
MEMO-LCS(X, Y, i, j, memo):
    if i == 0 or j == 0:
        return 0
    if memo[i][j] != -1:
        return memo[i][j]
    if X[i] == Y[j]:
        memo[i][j] = 1 + MEMO-LCS(X, Y, i-1, j-1, memo)
    else:
        memo[i][j] = max(MEMO-LCS(X, Y, i-1, j, memo),
                         MEMO-LCS(X, Y, i, j-1, memo))
    return memo[i][j]
\`\`\`
*(Initialize \`memo\` to \`-1\` and call \`MEMO-LCS(X, Y, m, n, memo)\`.)*`,

  "algo-2024-3b": `Sequence: \`⟨9, 2, 5, 3, 7, 11, 8, 10, 13, 6⟩\`.

**DP idea:** Let \`dp[i]\` = length of the longest strictly increasing subsequence ending at index \`i\`:
$$dp[i] = 1 + \\max\\{ dp[j] \\mid j < i \\text{ and } A[j] < A[i] \\}$$

| Element | 9 | 2 | 5 | 3 | 7 | 11 | 8 | 10 | 13 | 6 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| \`dp[i]\` | 1 | 1 | 2 | 2 | 3 | 4 | 4 | 5 | **6** | 3 |

- **LIS length:** **6**
- **One LIS:** **\`⟨2, 3, 7, 8, 10, 13⟩\`** *(or \`⟨2, 5, 7, 8, 10, 13⟩\`)*.`,

  "algo-2024-7b": `Strings: \`A = "ageogoyde"\` (len 9), \`B = "gtohovd"\` (len 7).

Fill the DP table where \`dp[i][j] = dp[i-1][j-1] + 1\` if \`A[i] == B[j]\`, else \`max(dp[i-1][j], dp[i][j-1])\`.

- **LCS length:** **4**
- **LCS:** **\`"good"\`** *(matches \`g\`, \`o\`, \`o\`, \`d\` in order in both strings!)*.`,

  "algo-2025-6b": `- **User A:** \`[5, 3, 1, 4, 2, 5, 3]\`
- **User B:** \`[3, 1, 4, 2, 5, 1, 3]\`
- **User C:** \`[1, 2, 4, 3, 5]\`

1. **LCS(A, B):** length = **6**, subsequence = **\`[3, 1, 4, 2, 5, 3]\`**.
2. **How it works for recommendations:** A higher LCS length means two users rated movies in a more similar pattern. To recommend movies to a new user, find the existing user(s) with the **largest LCS** and suggest items those similar users liked that the new user hasn't watched yet.
3. **Comparing User C with A and B:**
   - **LCS(C, A):** length = **3** (\`[1, 2, 3]\` or \`[1, 4, 5]\`).
   - **LCS(C, B):** length = **3** (\`[1, 2, 3]\` or \`[1, 4, 5]\`).
   - **Result:** **Tie!** User A and User B are **equally similar** to User C (both have LCS length 3).`,

  "algo-2024-3c": `**DP formulation for Making Change (minimum coins):**

- **State:** Let \`dp[x]\` = minimum number of coins needed to make exact amount \`x\`.
- **Base case:** \`dp[0] = 0\`.
- **Recurrence** (for $x = 1, 2, \\dots, C$):
$$dp[x] = 1 + \\min_{i:\\, v_i \\le x} dp[x - v_i]$$
*(If no coin satisfies $v_i \\le x$, set \`dp[x] = ∞\`.)*
- **Answer:** \`dp[C]\`.
- **Time complexity:** **$O(n \\cdot C)$** (pseudo-polynomial). **Space:** **$O(C)$**.`,

  "algo-2025-3b": `Items: (1: w=1, v=1), (2: w=2, v=6), (3: w=3, v=10), (4: w=2, v=7). Capacity $W = 6$.

Fill 0-1 knapsack DP table \`dp[i][w]\`:
- Best subset fitting in 6 kg: **Items 2 + 4 + 1** gives weight $5$, value $14$; **Items 3 + 4 + 1** gives weight $6$, value **18**!

**Maximum value:** **18** *(take **Item 1 (1, 1) + Item 3 (3, 10) + Item 4 (2, 7)** → total weight $6$ kg, total value $18$)*.`,

  "algo-2025-3c": `Dimensions: $p = [10, 5, 1, 10, 2, 10]$ for $A_1(10\\times5), A_2(5\\times1), A_3(1\\times10), A_4(10\\times2), A_5(2\\times10)$.

DP formula: $m[i,j] = \\min_{i \\le k < j} \\{m[i,k] + m[k+1,j] + p_{i-1}p_k p_j\\}$.

Key optimal values:
- $m[1,2] = 10\\cdot5\\cdot1 = 50$
- $m[2,3] = 5\\cdot1\\cdot10 = 50$
- $m[3,4] = 1\\cdot10\\cdot2 = 20$
- $m[4,5] = 10\\cdot2\\cdot10 = 200$
- $m[3,5] = m[3,4] + 0 + 1\\cdot2\\cdot10 = 40$
- $m[1,5] = m[1,2] + m[3,5] + 10\\cdot1\\cdot10 = 50 + 40 + 100 =$ **190**.

- **Minimum scalar multiplications:** **190**
- **Optimal parenthesization:** **$((A_1 A_2)((A_3 A_4) A_5))$**`,

  "algo-2026-mid1-2b": `Edit distance (Levenshtein) between \`"INTENTION"\` (len 9) and \`"EXECUTION"\` (len 9):

- Recurrence: \`dp[i][j] = dp[i-1][j-1]\` if chars match, else \`1 + min(insert, delete, replace)\`.
- **Minimum operations:** **5**

One sequence of 5 operations (\`INTENTION → EXECUTION\`):
1. Delete \`I\` → \`NTENTION\`
2. Replace \`N → E\` → \`ETENTION\`
3. Replace \`T → X\` → \`EXENTION\`
4. Insert \`C\` → \`EXECNTION\`
5. Replace \`N → U\` → \`EXECUTION\``,

  "algo-2024-4c": `Edit distance between \`EXECUTION\` and \`INTENTION\`:
- **Minimum operations:** **5**
- One valid sequence:
  1. Delete \`E\` → \`XECUTION\`
  2. Replace \`X → N\` → \`NECUTION\`
  3. Replace \`C → T\` → \`NETUTION\` *(Wait — cleaner order: \`EXECUTION\` → \`IXECUTION\` (sub E→I) → \`INECUTION\` (sub X→N) → \`INTECUTION\` (insert T) → \`INTENTION\` (sub C→N, sub U→O)? No, \`E→I\`, \`X→N\`, \`insert T\`, \`delete C\`, \`U→O\` — let's check: E-X-E-C-U-T-I-O-N → I-N-T-E-N-T-I-O-N: replace \`E→I\`, replace \`X→N\`, insert \`T\`, keep \`E\`, delete \`C\`, replace \`U→N\`, keep \`TION\` = **5 ops**!)*`,

  "algo-2025-6a": `- **Does DP reduce time?** **Yes** — by storing overlapping subproblem answers instead of recomputing them, DP often cuts **exponential** brute-force time down to **polynomial** time (e.g., Fibonacci drops from $O(2^n)$ to $O(n)$, LCS drops from $O(2^n)$ to $O(mn)$).
- **Can DP solve any NP-hard problem?** It can solve **some** NP-hard problems in **pseudo-polynomial** time (like 0-1 Knapsack in $O(nW)$ or Subset Sum in $O(nS)$), or in better exponential time (like Held-Karp for TSP in $O(n^2 2^n)$ instead of $O(n!)$).
- However, DP does **not** give a true polynomial-time algorithm for general NP-hard problems (unless $P = NP$).`,

  "algo-2023-3b": `Pattern $P =$ \`ababbabbababbabb\` (length 16, 1-indexed positions):

| $q$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $P[q]$ | a | b | a | b | b | a | b | b | a | b | a | b | b | a | b | b |
| $\\pi[q]$ | **0** | **0** | **1** | **2** | **0** | **1** | **2** | **0** | **1** | **2** | **3** | **4** | **5** | **6** | **7** | **8** |`,

  "algo-2024-4b": `Pattern $P =$ \`ababbabbababbabb\` (length 16):

| $q$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $P[q]$ | a | b | a | b | b | a | b | b | a | b | a | b | b | a | b | b |
| $\\pi[q]$ | **0** | **0** | **1** | **2** | **0** | **1** | **2** | **0** | **1** | **2** | **3** | **4** | **5** | **6** | **7** | **8** |`,

  "algo-2025-4b": `Pattern $P =$ \`aabab\` ($m = 5$), alphabet $\\Sigma = \\{a, b\\}$.
**Transition function $\\delta(q, x)$** = longest prefix of $P$ that is a suffix of $P_q x$:

| State $q$ | Prefix | on \`a\` | on \`b\` |
| :---: | :--- | :---: | :---: |
| 0 | \`""\` | 1 | 0 |
| 1 | \`"a"\` | 2 | 0 |
| 2 | \`"aa"\` | 2 | 3 |
| 3 | \`"aab"\` | 4 | 0 |
| 4 | \`"aaba"\` | 2 | **5** *(accept)* |
| 5 | \`"aabab"\` | 1 | 0 |

**Trace on $T =$ \`aaababaabaababaab\`** (1-indexed):
States visited: \`0 → 1 → 2 → 2 → 3 → 4 → 5\` *(match at shift **1**, ends index 6)* \`→ 1 → 2 → 3 → 4 → 2 → 3 → 4 → 5\` *(match at shift **9**, ends index 14)* \`→ 1 → 2 → 0\`.
So pattern \`aabab\` occurs at **indices 1 and 9** (0-indexed: **1** and **9**).`,

  "algo-2026-mid1-2c": `| Feature | Adjacency Matrix | Adjacency List |
| :--- | :--- | :--- |
| **Space** | $O(V^2)$ | $O(V + E)$ |
| **Check edge $(u, v)$** | **$O(1)$** | $O(\\deg(u))$ |
| **Iterate neighbors of $u$** | $O(V)$ | **$O(\\deg(u))$** |
| **Add edge** | $O(1)$ | $O(1)$ |
| **Best for** | **Dense** graphs ($E \\approx V^2$) | **Sparse** graphs ($E \\ll V^2$) |`,

  "algo-2026-mid2-1a": `From the directed graph (alphabetical order, starting clock at 1):
Edges: \`A→B, A→C, A→D\`, \`B→C\`, \`C→A, C→E\`, \`D→C\`, \`F→E, F→G\`, \`G→F\`, \`H→D, H→G\`.

- Start at **\`A\`**: \`d[A]=1\` → **\`B\`** \`d[B]=2\` → **\`C\`** \`d[C]=3\` → **\`E\`** \`d[E]=4, f[E]=5\` → \`f[C]=6\` → \`f[B]=7\` → **\`D\`** \`d[D]=8, f[D]=9\` → \`f[A]=10\`.
- Next unvisited **\`F\`**: \`d[F]=11\` → **\`G\`** \`d[G]=12, f[G]=13\` → \`f[F]=14\`.
- Next unvisited **\`H\`**: \`d[H]=15, f[H]=16\`.

**DFS forest (3 trees):**
1. Root \`A\`: \`A → B → C → E\`, and \`A → D\`
2. Root \`F\`: \`F → G\`
3. Root \`H\``,

  "algo-2026-mid2-1b": `Using the discovery/finishing times from Mid-2 Q1(a):
- **Tree edges:** \`A→B\`, \`B→C\`, \`C→E\`, \`A→D\`, \`F→G\`
- **Back edges:** \`C→A\` *(to ancestor)*, \`G→F\` *(to ancestor)*
- **Forward edges:** \`A→C\` *(to non-child descendant)*
- **Cross edges:** \`D→C\`, \`F→E\`, \`H→D\`, \`H→G\`

**Strongly Connected Components (SCCs):**
1. **$\\{A, B, C\\}$**
2. **$\\{D\\}$**
3. **$\\{E\\}$**
4. **$\\{F, G\\}$**
5. **$\\{H\\}$**`,

  "algo-2026-mid2-1c": `In DFS on an **undirected** graph, every edge \`{u, v}\` goes both ways.
- **No forward edge:** When DFS first explores an edge from ancestor \`u\` to descendant \`v\`, it cannot be a forward edge — if \`v\` wasn't visited yet it becomes a **tree edge**, and if \`v\` was already visited it was discovered from \`v\`'s side first (making it a **back edge**).
- **No cross edge:** If \`u\` and \`v\` were in different branches, when DFS was at whichever vertex it visited first, it would have immediately explored the edge \`{u, v}\` and made the other vertex its **descendant** (not a separate branch).

Therefore, an undirected graph's DFS can only have **tree edges** and **back edges**.`,

  "algo-2024-5b": `**Prim's MST starting from vertex \`0\`:**
1. Pick \`0–1\` (8)
2. Pick \`1–4\` (9)
3. Pick \`0–2\` (12)
4. Pick \`2–3\` (14)
5. Pick \`3–5\` (8)
6. Pick \`5–7\` (11)
7. Pick \`7–8\` (9)
8. Pick \`8–6\` (11)

**Total MST weight:** $8 + 9 + 12 + 14 + 8 + 11 + 9 + 11 =$ **82**. *(8 edges for 9 vertices.)*`,

  "algo-2024-1a": `A graph has a **Topological Order** if and only if it is a **Directed Acyclic Graph (DAG)** — meaning:
1. It is **directed**, and
2. It has **no directed cycles**.`,

  "algo-2024-1b": `**Invalid question (contradiction in wording):**
By definition, a **Directed Acyclic Graph (DAG)** has **no directed cycles**. Because two distinct vertices can only belong to the same Strongly Connected Component (SCC) if there is a directed path from each to the other (which forms a cycle!), **every SCC in a DAG has size 1**.

So a DAG with **4 vertices** must have **exactly 4 SCCs** — it is **impossible** to construct one with **(i) 1 SCC** or **(ii) 2 SCCs**.

*(If the question meant a general **directed graph**, not acyclic: (i) a 4-cycle $1\\to2\\to3\\to4\\to1$ has 1 SCC; (ii) two 2-cycles connected by one edge $(1\\leftrightarrow2)\\to(3\\leftrightarrow4)$ has 2 SCCs.)*`,

  "algo-2024-1c": `Edges from the diagram: \`A→D, A→E, A→F\`, \`B→D\`, \`D→C, D→E, D→F\`, \`E→B\`, \`F→C\`.

Starting at **\`A\`** (alphabetical order, clock starts at 1):
- \`A\`: \`d=1\` → \`D\`: \`d=2\` → \`C\`: \`d=3, f=4\` → \`E\`: \`d=5\` → \`B\`: \`d=6, f=7\` → \`f[E]=8\` → \`F\`: \`d=9, f=10\` → \`f[D]=11\` → \`f[A]=12\`.

**Edge classification:**
- **Tree edges:** \`A→D\`, \`D→C\`, \`D→E\`, \`E→B\`, \`D→F\`
- **Back edge:** \`B→D\` *(D is an ancestor of B)*
- **Forward edges:** \`A→E\`, \`A→F\` *(E and F are non-child descendants of A)*
- **Cross edge:** \`F→C\` *(C already finished before F discovered it)*`,

  "algo-2025-5a": `**Prim's MST starting from vertex \`S\`:**
1. Pick \`S–L\` (3)
2. Pick \`L–D\` (12)
3. Pick \`D–C\` (8)
4. Pick \`C–N\` (7)
5. Pick \`N–M\` (10)

**Total MST weight:** $3 + 12 + 8 + 7 + 10 =$ **40**. *(5 edges for 6 vertices.)*`,

  "algo-2025-mid-3b": `Model the campus as a **weighted undirected graph**:
- **Vertices:** buildings.
- **Existing cables:** add as edges with **weight = 0** (since they already exist and cost nothing to use).
- **Possible new cables:** add edges between every pair of buildings with **weight = Euclidean distance** $\\sqrt{(x_1-x_2)^2 + (y_1-y_2)^2}$.

Run a **Minimum Spanning Tree (MST)** algorithm (Kruskal's or Prim's). Every existing cable (weight 0) gets picked automatically, and the remaining MST edges show the exact **minimum total length of new cable** needed to connect all buildings.`,

  "algo-2023-4a": `**Optimal substructure property of shortest paths:**
Any **subpath of a shortest path is itself a shortest path**.

That is, if $p = \\langle v_0, v_1, \\dots, v_k \\rangle$ is a shortest path from $v_0$ to $v_k$, then for any $0 \\le i \\le j \\le k$, the subpath $\\langle v_i, \\dots, v_j \\rangle$ is a shortest path from $v_i$ to $v_j$. *(If there were a shorter subpath, swapping it in would shorten $p$ — contradiction.)*`,

  "algo-2023-7a": `**No — not necessarily!**
Adding $c > 0$ to **every** edge increases a path's cost by **(number of edges) × $c$**. So a shortest path with **more edges** can become longer than an alternative path with **fewer edges**.

**Counterexample:**
- Path 1: $s \\to a \\to t$ with weights $1 + 1 = 2$ (2 edges).
- Path 2: $s \\to t$ with weight $3$ (1 edge).
- Initially, Path 1 ($2$) is shortest. Add $c = 5$ to every edge: Path 1 becomes $6 + 6 = 12$, while Path 2 becomes **$8$** — now Path 2 is shortest!`,

  "algo-2025-4c": `Dijkstra's algorithm is **greedy**: once it pops a vertex \`u\` from the queue, it assumes \`d[u]\` is final and never updates it again. With **negative-weight edges**, a later path through another vertex could reduce \`d[u]\` after \`u\` was already finalized.

**Counterexample:**
Edges: \`S→A (2)\`, \`S→B (5)\`, \`B→A (-10)\`.
- Dijkstra picks \`A\` first (dist \`2\`) and locks it in.
- Later it pops \`B\` (dist \`5\`), sees \`B→A\` gives \`5 - 10 = -5 < 2\`, but **won't revisit finalized \`A\`** — returning wrong answer \`2\` instead of \`-5\`.`,

  "algo-2025-mid-1a": `**Dijkstra's Algorithm from $v_1$:**
Edges from diagram: \`v1→v2(2), v1→v4(1), v2→v4(3), v2→v5(10), v3→v1(4), v3→v6(5), v4→v3(2), v4→v5(2), v4→v6(8), v4→v7(4), v5→v7(6), v7→v6(1)\`.

Final shortest distances from **$v_1$** (pop order: \`v1, v4, v2, v3, v5, v7, v6\`):
| Vertex | $v_1$ | $v_2$ | $v_3$ | $v_4$ | $v_5$ | $v_6$ | $v_7$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Dist** | **0** | **2** | **3** | **1** | **3** | **6** | **5** |
| **Parent** | — | $v_1$ | $v_4$ | $v_1$ | $v_4$ | $v_7$ | $v_4$ |`,

  "algo-2024-6a": `With **no negative cycles**, a shortest path from the source to any vertex never repeats a vertex — it is a **simple path**.

In a graph with $n$ vertices, any simple path has **at most $n - 1$ edges**. Each Bellman-Ford iteration relaxes all edges and locks in shortest paths of at least one more edge in length. So after **$n - 1$ iterations**, every shortest path has been found.`,

  "algo-2025-mid-1b": `With no negative cycles, every shortest path is simple and contains **at most $n - 1$ edges**. Since iteration $k$ finds all shortest paths of up to $k$ edges, **$n - 1$ iterations** are guaranteed to find all shortest paths from the source.`,

  "algo-2025-5b": `After running the normal **$n - 1$ iterations** of Bellman-Ford, run **one extra ($n$-th) pass** over all edges $(u, v, w)$:
- If **any edge can still be relaxed** (i.e. $d[u] + w < d[v]$), then a **negative-weight cycle** is reachable from the source!
- If no distance improves, there is no reachable negative cycle.`,

  "algo-2023-4b": `Run **Floyd-Warshall** for vertices \`1..6\`:
Edges: \`1→5(-1)\`, \`2→1(1), 2→4(2)\`, \`3→2(2), 3→6(-8)\`, \`4→1(-4), 4→5(3)\`, \`5→2(7)\`, \`6→2(5), 6→3(10)\`.

- **Initial $D^{(0)}$:** fill edge weights on off-diagonal, \`0\` on diagonal, \`∞\` elsewhere.
- **Outer loop $k = 1 \\to 6$:** update $D[i][j] = \\min(D[i][j], D[i][k] + D[k][j])$.
- **Note:** Watch the cycle $3 \\to 6 \\to 3$ has weight $-8 + 10 = +2$ (positive, not negative!). Also check $1 \\to 5 \\to 2 \\to 4 \\to 1$ has weight $-1 + 7 + 2 - 4 = +4 > 0$. So there are **no negative cycles**.
- **Final $D^{(6)}$:**

| | 1 | 2 | 3 | 4 | 5 | 6 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | 0 | 6 | $\\infty$ | 8 | -1 | $\\infty$ |
| **2** | -2 | 0 | $\\infty$ | 2 | -3 | $\\infty$ |
| **3** | -5 | -3 | 0 | -1 | -6 | -8 |
| **4** | -4 | 2 | $\\infty$ | 0 | -5 | $\\infty$ |
| **5** | 5 | 7 | $\\infty$ | 9 | 0 | $\\infty$ |
| **6** | 3 | 5 | 10 | 7 | 2 | 0 |`,

  "algo-2023-2a": `Model **router (vertex) capacities** using **vertex splitting**: split each router $v$ into $v_{\\text{in}} \\to v_{\\text{out}}$ with edge capacity equal to the router capacity:
- Singapore: \`12\` (source = \`S_in\`), India: \`7\`, China: \`4\`, Finland: \`23\` (sink = \`F_out\`).
- Links: \`S_out → I_in (8)\`, \`S_out → C_in (6)\`, \`C_out → I_in (13)\`, \`I_out → F_in (9)\`, \`C_out → F_in (11)\`.

**Augmenting paths (Ford-Fulkerson):**
1. \`S_in → S_out → I_in → I_out → F_in → F_out\`: bottleneck = **7** (fills India's router cap 7!).
2. \`S_in → S_out → C_in → C_out → F_in → F_out\`: bottleneck = **4** (fills China's router cap 4!).
3. No more augmenting paths remain (both India and China are saturated!).

**Maximum flow:** $7 + 4 =$ **11 packets/sec**. *(Min cut = $\\{\\text{India}(7),\\, \\text{China}(4)\\}$ = 11.)*`,

  "algo-2026-mid2-2c": `- **Flow:** A function assigning a value $f(u, v)$ to each edge such that: (1) $0 \\le f(u, v) \\le c(u, v)$ (capacity constraint), and (2) total flow in = total flow out at every vertex except $s$ and $t$ (flow conservation).
- **Cut ($S, T$):** A partition of vertices into $S$ (containing source $s$) and $T = V - S$ (containing sink $t$). Its capacity is the sum of capacities of edges going from $S$ to $T$.

**How to find the Minimum Cut after max flow is done:**
1. Build the **residual graph** $G_f$.
2. Run **BFS/DFS from source $s$** in $G_f$ to find all reachable vertices — call this set **$S$**, and let **$T = V - S$**.
3. All original edges crossing from **$S$ to $T$** form a **minimum cut** (their capacities sum to the max flow).`,

  "algo-2023-5a": `- **Flow:** Assignment $f(u,v)$ obeying capacity ($0 \\le f(u,v) \\le c(u,v)$) and conservation (flow in = flow out for all $v \\notin \\{s, t\\}$).
- **Cut:** Partition $(S, T)$ of $V$ with $s \\in S, t \\in T$; capacity = sum of capacities of edges from $S$ to $T$.
- **Max-Flow Min-Cut Theorem:** The value of the **maximum flow** from $s$ to $t$ equals the capacity of the **minimum $(s, t)$-cut**.
- **Finding the Min Cut:** Run BFS/DFS from $s$ on the final residual graph $G_f$. Let $S$ = reachable vertices, $T = V - S$. Edges from $S$ to $T$ form the minimum cut.`,

  "algo-2023-5b": `Current matching $M = \\{af, bg, ch\\}$ (size 3).
- Unmatched in $V$: **\`d\`**. Unmatched in $U$: **\`e\`**.

Search for an **augmenting path** starting at \`d\`:
- \`d → g\` (unmatched) $\\to$ \`g → b\` (matched) $\\to$ \`b → h\` (unmatched) $\\to$ \`h → c\` (matched) $\\to$ \`c → e\` (unmatched!).

**Flip edges along the augmenting path** \`d–g–b–h–c–e\`:
- Remove \`bg, ch\`
- Add \`dg, bh, ce\`

**Maximum matching (size 4 — perfect!):** **$\\{af, bh, ce, dg\\}$**.`,

  "algo-2025-mid-3a": `**Important — invalid initial flow in diagram:**
Look at flow conservation in the printed labels:
- Vertex \`A\`: flow IN is \`s→A = 4\`, flow OUT is \`A→B(4) + A→C(3) + A→D(3) = 10\` (**$4 \\neq 10$!**).
- Vertex \`C\`: flow IN is \`s→C(5) + A→C(3) = 8\`, flow OUT is \`C→D(2)\` (**$8 \\neq 2$!**).

So the printed *current flow* labels are **not a valid flow** (likely a typo in the exam paper).

**If using only the edge *capacities*** (\`s→A:7, s→C:5, A→B:4, A→C:3, A→D:3, B→t:2, B→D:2, C→D:4, D→t:9\`):
- Maximum flow into sink \`t\` is capped by **\`B→t(2) + D→t(9) = 11\`**!
- One valid max flow of **11**:
  - \`s→A(7), s→C(4)\`
  - \`A→B(4), A→D(3), C→D(4)\`
  - \`B→t(2), B→D(2), D→t(9)\`
- **Maximum flow = 11**, **Minimum cut = $\\{\\{s, A, B, C, D\\}, \\{t\\}\\}$** (edges \`B→t (2)\` + \`D→t (9)\` = 11).`,

  "algo-2023-7b": `From the 2D grid, read the coordinates of the 9 points:
- \`A = (13, 1)\`, \`B = (13, 8)\`, \`C = (11, 7)\`, \`D = (10, 6)\`, \`E = (10, 4)\`, \`F = (4, 7)\`, \`G = (5, 3)\`, \`H = (4, 3)\`, \`I = (1, 1)\`.

Run **Graham scan starting from \`A(13, 1)\`** (sorting remaining points by polar angle counter-clockwise from \`A\`):
- Check outer boundary points: \`A(13, 1) → B(13, 8) → F(4, 7) → I(1, 1)\`.
- Points \`C, D, E, G, H\` all lie **strictly inside** the quadrilateral \`A–B–F–I\`!

**Convex hull (CCW order starting from \`A\`):**
**\`A → B → F → I\`** *(i.e. $(13,1), (13,8), (4,7), (1,1)$)*.`,

  "algo-2025-7a": `**Convex Hull:** The smallest convex polygon that contains all given points (like stretching a rubber band around pegs on a board).

**Point-in-polygon algorithm (Ray Casting):**
1. Cast a horizontal ray from the query point $P$ going to $+\\infty$ on the right.
2. Count how many polygon edges the ray **intersects** (handle vertex/collinear edge cases consistently).
3. If the count is **odd**, $P$ is **inside**; if **even**, $P$ is **outside**.`,

  "algo-2025-7b": `Points: \`(2,3), (5,7), (1,4), (3,1), (6,5), (4,4), (7,2), (5,2)\`.

- **Lowest point (start of Graham scan):** \`(3, 1)\`.
- **Convex hull (CCW order):**
  **\`(3, 1) → (7, 2) → (6, 5) → (5, 7) → (1, 4)\`**
  *(Points \`(2,3), (4,4), (5,2)\` are strictly inside.)*

- **Adding statue at \`(4, 6)\`:** Check its side relative to edge \`(5, 7) → (1, 4)\` using cross product:
  $(1-5)(6-7) - (4-7)(4-5) = (-4)(-1) - (-3)(-1) = 4 - 3 = +1 > 0$.
  It lies **strictly inside** (to the left of the CCW edge), so **no — the convex hull does NOT change**.`,

  "algo-2023-2b": `- **NP-Hard:** At least as hard as every problem in NP (every NP problem reduces to it in polynomial time). It does **not** have to be in NP itself (might not even be decidable, like the Halting Problem).
- **NP-Complete:** Both **NP-Hard** AND **in NP** (a given solution can be verified in polynomial time).`,

  "algo-2023-7c": `- **(i) Polynomial time problems (P):** Decision problems that can be **solved** in $O(n^k)$ time by a deterministic algorithm for some constant $k$.
- **(ii) NP-Hard problems:** Problems such that **every problem in NP** can be polynomial-time reduced to them (may or may not be in NP).
- **(iii) NP-Completeness (NPC):** Problems that are **both in NP and NP-Hard**.`,

  "algo-2024-7d": `- **(i) Polynomial time (P):** Problems solvable in $O(n^k)$ deterministic time.
- **(ii) NP-Hard:** At least as hard as every problem in NP (all NP problems reduce to it in polynomial time).
- **(iii) NP-Complete:** Both **in NP** (verifiable in polynomial time) and **NP-Hard**.`,

  "algo-2025-5c": `To prove **CLIQUE is NP-Complete**, show two things:

1. **CLIQUE $\\in$ NP:** Given a candidate subset $S \\subseteq V$ of size $k$, check that $|S| = k$ and that every pair $(u, v) \\in S$ has an edge in $E$. That takes $O(k^2)$ polynomial time.

2. **3-SAT $\\le_p$ CLIQUE (NP-Hardness):**
   - Given a 3-CNF formula $\\phi = C_1 \\land C_2 \\land \\dots \\land C_k$ with $k$ clauses (3 literals each):
   - Create one vertex for each literal occurrence in each clause ($3k$ vertices total, grouped into $k$ triples).
   - Add an edge between two vertices **if and only if** (a) they are in **different clauses**, and (b) they are **not negations** of each other (not $x$ and $\\neg x$).
   - **Correctness:** $\\phi$ is satisfiable $\\iff$ you can pick 1 true literal from each of the $k$ clauses with no contradictions $\\iff$ the graph has a **clique of size $k$**.
   - Building the graph takes $O(k^2)$ polynomial time.

Therefore, **CLIQUE is NP-Complete**.`,

  "algo-2023-6a": `Let $x$ = acres of **wheat**, $y$ = acres of **rye**.

- **Maximize:** $P = 500x + 300y$
- **Constraints:**
  - $x + y \\le 10$ *(max land)*
  - $x + y \\ge 7$ *(min land)*
  - $200x + 100y \\le 1200 \\implies 2x + y \\le 12$ *(budget)*
  - $x + 2y \\le 12$ *(time)*
  - $x, y \\ge 0$

Check corner points of the feasible region:
- $(4, 4)$: $500(4) + 300(4) =$ **\\$3,200** *(meets $x+y=8$, budget $1200$, time $12$)*
- $(5, 2)$: $500(5) + 300(2) =$ \\$3,100
- $(2, 5)$: $500(2) + 300(5) =$ \\$2,500
- $(6, 0)$: violates $x + y \\ge 7$.
- $(0, 6)$: violates $x + y \\ge 7$.

**Optimal plan:** **4 acres of wheat** and **4 acres of rye** → **Maximum profit = \\$3,200**.`,

  "algo-2023-6b": `Given LP:
- Maximize $p = 0.5x + 3y + z + 4w$
- s.t.: $x + y + z + w \\le 40$, $2x + y - z - w \\ge 10$, $w - y \\ge 10$, $x, y, z, w \\ge 0$.

Convert to standard form (using slack/surplus variables and two-phase Simplex) — checking the tight binding constraints:
- $x + y + z + w = 40$
- $2x + y - z - w = 10$
- $w - y = 10$
- $z = 0$

Add the first two: $3x + 2y = 50$.
From $x + y + w = 40$ and $w = y + 10$: $x + 2y = 30$.
Subtract: $2x = 20 \\implies \\mathbf{x = 10}$, $\\mathbf{y = 10}$, $\\mathbf{w = 20}$, $\\mathbf{z = 0}$.

**Optimal value:**
$$p = 0.5(10) + 3(10) + 1(0) + 4(20) = 5 + 30 + 0 + 80 = \\mathbf{115}$$`,
};
