export const linearAlgebraSolutions: Record<string, string> = {
  "lin-2026-mid-2a": `Each column of $A$ is the output for a standard basis vector:
$$A \\begin{bmatrix} x \\\\ y \\end{bmatrix} = x \\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\end{bmatrix} + y \\begin{bmatrix} -2 \\\\ 0 \\\\ 1 \\end{bmatrix} \\implies A = \\begin{bmatrix} 1 & -2 \\\\ 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$$

Similarly for $B$:
$$B \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix} = x \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix} + y \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} + z \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix} \\implies B = \\begin{bmatrix} 0 & 1 & -1 \\\\ 1 & -1 & 0 \\end{bmatrix}$$`,

  "lin-2024-2b": `Since $x = (r, s, -1)$ is perpendicular to both $u$ and $v$, their dot products must be $0$:
- $x \\cdot u = 0 \\implies 2r - s - 1 = 0 \\implies 2r - s = 1$
- $x \\cdot v = 0 \\implies -r + 2s + 0 = 0 \\implies r = 2s$

Substitute $r = 2s$ into the first equation:
$$2(2s) - s = 1 \\implies 3s = 1 \\implies s = \\frac{1}{3}, \\quad r = \\frac{2}{3}$$

So $x = \\left(\\frac{2}{3}, \\frac{1}{3}, -1\\right)$.`,

  "lin-2024-1b": `**False** in general — matrix multiplication is not commutative ($AB \\neq BA$).

Expand the left side:
$$(A - B)(A + B) = A^2 + AB - BA - B^2$$
This equals $A^2 - B^2$ only when $AB = BA$.

**Counterexample:**
$$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}, \\quad B = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$$
- $A - B = \\begin{bmatrix} 1 & -1 \\\\ 0 & 0 \\end{bmatrix}$, $A + B = \\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix}$, so $(A-B)(A+B) = \\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix}$.
- $A^2 - B^2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} - \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$.

Since they are not equal, the statement is false.`,

  "lin-2024-1a": `First simplify the expression inside the parentheses:
$$A^T - (A - B)^T = A^T - (A^T - B^T) = B^T$$

So the whole expression simplifies to $v^T B^T C$:
$$v^T B^T = \\begin{bmatrix} 0 & 1 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 1 \\end{bmatrix}$$
$$v^T B^T C = \\begin{bmatrix} 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 0 & 6 \\end{bmatrix} = \\begin{bmatrix} 0 & 6 \\end{bmatrix}$$`,

  "lin-2025-1a": `First compute the transposes:
$$A^T = \\begin{bmatrix} 2 & -5 \\\\ 3 & 1 \\end{bmatrix}, \\quad B^T = \\begin{bmatrix} 0 & 1 \\\\ -1 & -1 \\end{bmatrix}, \\quad v^T = \\begin{bmatrix} 2 & -4 \\end{bmatrix}$$

**(i) $AB^T + vv^T$:**
$$AB^T = \\begin{bmatrix} 2 & 3 \\\\ -5 & 1 \\end{bmatrix} \\begin{bmatrix} 0 & 1 \\\\ -1 & -1 \\end{bmatrix} = \\begin{bmatrix} -3 & -1 \\\\ -1 & -6 \\end{bmatrix}$$
$$vv^T = \\begin{bmatrix} 2 \\\\ -4 \\end{bmatrix} \\begin{bmatrix} 2 & -4 \\end{bmatrix} = \\begin{bmatrix} 4 & -8 \\\\ -8 & 16 \\end{bmatrix}$$
$$AB^T + vv^T = \\begin{bmatrix} 1 & -9 \\\\ -9 & 10 \\end{bmatrix}$$

**(ii) $v^Tv + v^TBA^Tv$:**
- $v^Tv = 2^2 + (-4)^2 = 20$.
- $A^Tv = \\begin{bmatrix} 2 & -5 \\\\ 3 & 1 \\end{bmatrix} \\begin{bmatrix} 2 \\\\ -4 \\end{bmatrix} = \\begin{bmatrix} 24 \\\\ 2 \\end{bmatrix}$.
- $BA^Tv = \\begin{bmatrix} 0 & -1 \\\\ 1 & -1 \\end{bmatrix} \\begin{bmatrix} 24 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} -2 \\\\ 22 \\end{bmatrix}$.
- $v^TBA^Tv = (2)(-2) + (-4)(22) = -4 - 88 = -92$.

Total: $20 + (-92) = -72$.`,

  "lin-2024-1c": `Let $v = \\begin{bmatrix} v_1 \\\\ \\vdots \\\\ v_n \\end{bmatrix}$ and $w = \\begin{bmatrix} w_1 \\\\ \\vdots \\\\ w_n \\end{bmatrix}$.

Then:
$$v^Tw = \\sum_{i=1}^{n} v_i w_i = \\sum_{i=1}^{n} w_i v_i = w^Tv$$
(because multiplication of real numbers is commutative).

Or by transpose: since $v^Tw$ is a $1 \\times 1$ scalar, $(v^Tw)^T = v^Tw$. On the other hand, $(v^Tw)^T = w^T (v^T)^T = w^Tv$. Therefore $v^Tw = w^Tv$.`,

  "lin-2025-1b": `For an $n \\times 1$ column vector $x = [x_1, x_2, \\dots, x_n]^T$:

| Property | $x^Tx$ (Inner / Dot product) | $xx^T$ (Outer product) |
| :--- | :--- | :--- |
| **Size** | $1 \\times 1$ (a scalar) | $n \\times n$ (a square matrix) |
| **Entries** | $\\sum_{i=1}^n x_i^2 = \\|x\\|^2$ | $(i, j)$ entry is $x_i x_j$ |
| **Symmetry** | Just a number | Symmetric matrix |
| **Rank** | $1$ if $x \\neq 0$ (else $0$) | Always $\\le 1$ (every row is a multiple of $x^T$) |`,

  "lin-2025-1c": `From the two dot products:
- $x \\cdot r = 1 \\implies 2c - d = 1$
- $x \\cdot s = 0 \\implies -c + 2d = 0 \\implies c = 2d$

Substitute $c = 2d$ into the first equation:
$$2(2d) - d = 1 \\implies 3d = 1 \\implies d = \\frac{1}{3}, \\quad c = \\frac{2}{3}$$

So $x = \\left(\\frac{2}{3}, \\frac{1}{3}\\right)$.`,

  "lin-2025-4a": `Compute the first few powers:
$$A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\quad A^2 = \\begin{bmatrix} 1 & 1 & 3 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\quad A^3 = \\begin{bmatrix} 1 & 1 & 5 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 1 \\end{bmatrix}$$

Pattern for any positive integer $n \\ge 1$:
$$A^n = \\begin{bmatrix} 1 & 1 & 2n - 1 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 1 \\end{bmatrix}$$

*(Proof by induction: base $n=1$ gives $2(1)-1=1$. Assuming it holds for $n$, multiplying $A^n A$ puts $1(1)+1(1)+(2n-1)(1) = 2n+1 = 2(n+1)-1$ in the $(1,3)$ entry, and keeps all other entries unchanged.)*`,

  "lin-2025-5b": `First find $A^{-1}$. Here $\\det(A) = (1)(4) - (2)(3) = -2$:
$$A^{-1} = \\frac{1}{-2} \\begin{bmatrix} 4 & -2 \\\\ -3 & 1 \\end{bmatrix} = \\begin{bmatrix} -2 & 1 \\\\ 1.5 & -0.5 \\end{bmatrix}$$

Now multiply $A^{-1}B$:
$$A^{-1}B = \\begin{bmatrix} -2 & 1 \\\\ 1.5 & -0.5 \\end{bmatrix} \\begin{bmatrix} -1 & 2 & -3 \\\\ 4 & -5 & 6 \\end{bmatrix} = \\begin{bmatrix} 6 & -9 & 12 \\\\ -3.5 & 5.5 & -7.5 \\end{bmatrix}$$`,

  "lin-2024-7b": `Consider the linear system $Ax = b$ where $A$ is an $n \\times n$ square matrix.

- If the **columns of $A$ are linearly independent**, then $A$ has $n$ pivot positions (one in every row and every column). So $Ax = 0$ has only the trivial solution ($x = 0$, meaning one-to-one), and $Ax = b$ has a solution for every $b \\in \\mathbb{R}^n$ (onto). Hence $A$ is invertible.
- Conversely, if the **columns are linearly dependent**, some column is a combination of the others, so there is a non-zero $x$ with $Ax = 0$. Then $A$ is not one-to-one, so $A^{-1}$ cannot exist.

**Example:**
- Invertible: $A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 3 \\end{bmatrix}$ has independent columns $\\implies \\det(A) = 3 \\neq 0$.
- Not invertible: $B = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ has col 2 $= 2 \\times$ col 1 (dependent) $\\implies \\det(B) = 0$.`,

  "lin-2025-2": `**Note on (e):** The question says "where $a, b, c, d$ are scalars" — small typo, it means $a, b, c, d, e, f$ (with $d, e, f \\neq 0$).

- **(a) 5 equations in 4 unknowns:** Could have **no solution**, **a unique solution**, or **infinitely many solutions**. (Since there are more equations than unknowns, it is often inconsistent, though dependent equations can still leave 1 or $\\infty$ solutions.)
- **(b) 3 equations in 2 unknowns, rank = 2:** Either **a unique solution** (if the system is consistent, since rank = number of unknowns = 2) or **no solution** (if the augmented matrix has rank 3).
- **(c) $Ax = 0$, $A$ non-singular:** **Unique (trivial) solution only:** $x = 0$.
- **(d) Homogeneous system of 3 equations in 4 unknowns:** **Infinitely many solutions** (always consistent since $x=0$ works, and at least $4 - 3 = 1$ free variable).
- **(e) $a/d = b/e = c/f$:** Both equations represent the **same line**, so **infinitely many solutions** (assuming the coefficients are not all zero).
- **(f) RREF has row $[0\\;0\\;0 \\mid 1]$:** That means $0 = 1$ (a contradiction), so **no solution** (inconsistent).`,

  "lin-2026-mid-3b": `Do $R_2 \\leftarrow R_2 - 2R_1$:
$$\\begin{aligned} 2x + 5y + z &= 0 \\\\ (d - 10)y - z &= 2 \\\\ y - z &= 3 \\end{aligned}$$

**(i) Row exchange:** Happens when the second pivot is zero: $d - 10 = 0 \\implies \\mathbf{d = 10}$.
Swapping $R_2$ and $R_3$ gives the non-singular triangular system:
$$\\begin{aligned} 2x + 5y + z &= 0 \\\\ y - z &= 3 \\\\ -z &= 2 \\end{aligned}$$
*(Unique solution: $z = -2, y = 1, x = -3/2$.)*

**(ii) Singular:** Eliminate $y$ in $R_3$ using $R_3 \\leftarrow R_3 - \\frac{1}{d-10}R_2$. The third pivot becomes:
$$-1 - \\frac{-1}{d-10} = -1 + \\frac{1}{d-10} = 0 \\implies d - 10 = 1 \\implies \\mathbf{d = 11}$$`,

  "lin-2024-3a": `Eliminate $x$ using $R_2 \\leftarrow R_2 - 2R_1$:
$$\\begin{aligned} 2x + 5y + z &= 0 \\\\ (d - 10)y - z &= 2 \\\\ y - z &= 3 \\end{aligned}$$

- **Forces a row exchange:** When the second pivot is $0$, i.e. $d - 10 = 0 \\implies \\mathbf{d = 10}$.
- **Makes the system singular:** For the last two equations $(d-10)y - z = 2$ and $y - z = 3$ to be parallel (no unique solution), the coefficients of $y$ must match: $d - 10 = 1 \\implies \\mathbf{d = 11}$.`,

  "lin-2025-3a": `Perform row operations on the augmented matrix:
- $R_2 \\leftarrow R_2 - 2R_1$: $[0,\\; -5,\\; -8 \\mid a^2 - 8]$
- $R_3 \\leftarrow R_3 + R_1$: $[0,\\; -5,\\; -8 \\mid a + 4]$
- $R_3 \\leftarrow R_3 - R_2$: $[0,\\; 0,\\; 0 \\mid (a + 4) - (a^2 - 8)]$

For the system to be consistent, the last entry must be $0$:
$$-a^2 + a + 12 = 0 \\implies a^2 - a - 12 = 0 \\implies (a - 4)(a + 3) = 0$$

So $\\mathbf{a = 4}$ or $\\mathbf{a = -3}$.`,

  "lin-2024-3b": `Write the augmented matrix and reduce to RREF:
$$\\left[\\begin{array}{ccccc|c} 1 & 0 & -1 & 0 & -3 & 1 \\\\ 3 & 1 & -1 & 1 & -9 & 3 \\\\ 1 & 0 & -1 & 1 & -2 & 1 \\end{array}\\right]$$
1. $R_2 \\leftarrow R_2 - 3R_1$, $R_3 \\leftarrow R_3 - R_1$:
$$\\left[\\begin{array}{ccccc|c} 1 & 0 & -1 & 0 & -3 & 1 \\\\ 0 & 1 & 2 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 & 1 & 0 \\end{array}\\right]$$
2. $R_2 \\leftarrow R_2 - R_3$:
$$\\left[\\begin{array}{ccccc|c} 1 & 0 & -1 & 0 & -3 & 1 \\\\ 0 & 1 & 2 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 & 1 & 0 \\end{array}\\right]$$

Pivot columns: $x_1, x_2, x_4$. Free variables: $x_3 = s, x_5 = t$.
- $x_1 = 1 + s + 3t$
- $x_2 = -2s + t$
- $x_4 = -t$

**Vector form:**
$$\\mathbf{x} = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} + s \\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} + t \\begin{bmatrix} 3 \\\\ 1 \\\\ 0 \\\\ -1 \\\\ 1 \\end{bmatrix}, \\quad s, t \\in \\mathbb{R}$$`,

  "lin-2025-3b": `Row-reduce the augmented matrix:
$$\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 1 \\\\ 2 & 3 & 2 & 3 \\\\ 3 & 4 & 3 & 5 \\end{array}\\right] \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - 3R_1}} \\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 1 \\\\ 0 & -1 & 0 & 1 \\\\ 0 & -2 & 0 & 2 \\end{array}\\right] \\xrightarrow{\\substack{R_3 - 2R_2 \\\\ -R_2}} \\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 1 \\\\ 0 & 1 & 0 & -1 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$$
Then $R_1 \\leftarrow R_1 - 2R_2$:
$$\\left[\\begin{array}{ccc|c} 1 & 0 & 1 & 3 \\\\ 0 & 1 & 0 & -1 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$$

Free variable $x_3 = t$. So $x_1 = 3 - t$, $x_2 = -1$, $x_3 = t$:
$$\\mathbf{x} = \\begin{bmatrix} 3 \\\\ -1 \\\\ 0 \\end{bmatrix} + t \\begin{bmatrix} -1 \\\\ 0 \\\\ 1 \\end{bmatrix}, \\quad t \\in \\mathbb{R}$$`,

  "lin-2024-2a": `The coefficient matrix is $A = \\begin{bmatrix} -1 & 2 \\\\ 0 & -1 \\end{bmatrix}$.

Solve $Ax = \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix}$:
- $-x_2 = 0 \\implies x_2 = 0$
- $-x_1 + 0 = -1 \\implies x_1 = 1$
So $x = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$.

For powers of $A$:
$$A^n = \\begin{bmatrix} (-1)^n & 2n(-1)^{n-1} \\\\ 0 & (-1)^n \\end{bmatrix} \\implies A^{2025} = \\begin{bmatrix} -1 & 4050 \\\\ 0 & -1 \\end{bmatrix}$$

Multiply:
$$A^{2025}x = \\begin{bmatrix} -1 & 4050 \\\\ 0 & -1 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ 0 \\end{bmatrix}$$`,

  "lin-2024-4b": `We have $p(x) = a + bx + cx^2 + dx^3$ and $p'(x) = b + 2cx + 3dx^2$.

Plug in the 4 conditions:
1. $a + b + c + d = 1$
2. $b + 2c + 3d = 5$
3. $a - b + c - d = 3$
4. $b - 2c + 3d = 1$

- Add (1) and (3): $2a + 2c = 4 \\implies a + c = 2$.
- Subtract (3) from (1): $2b + 2d = -2 \\implies b + d = -1$.
- Subtract (4) from (2): $4c = 4 \\implies \\mathbf{c = 1}$, so $\\mathbf{a = 1}$.
- Add (2) and (4): $2b + 6d = 6 \\implies b + 3d = 3$. Subtract $b + d = -1$: $2d = 4 \\implies \\mathbf{d = 2}$, so $\\mathbf{b = -3}$.

$$p(x) = 1 - 3x + x^2 + 2x^3$$`,

  "lin-2026-mid-1a": `Look at the three vectors:
$$v_1 = \\begin{bmatrix} 8 \\\\ 3 \\\\ 1 \\end{bmatrix}, \\quad v_2 = \\begin{bmatrix} -16 \\\\ -6 \\\\ -2 \\end{bmatrix} = -2v_1, \\quad v_3 = \\begin{bmatrix} 10 \\\\ 5 \\\\ 3 \\end{bmatrix}$$

- $v_2$ is just a scalar multiple of $v_1$, so it adds no new direction.
- $v_1$ and $v_3$ are not multiples of each other, so they are linearly independent.

Therefore, $\\operatorname{span}(S)$ is a **plane through the origin** in $\\mathbb{R}^3$.`,

  "lin-2026-mid-1b": `Check whether $c_1 \\begin{bmatrix} 4 \\\\ 3 \\end{bmatrix} + c_2 \\begin{bmatrix} 4 \\\\ 7 \\end{bmatrix} + c_3 \\begin{bmatrix} 12 \\\\ 13 \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ -1 \\end{bmatrix}$ has a solution.

Row-reduce the augmented matrix:
$$\\left[\\begin{array}{ccc|c} 4 & 4 & 12 & -1 \\\\ 3 & 7 & 13 & -1 \\end{array}\\right] \\xrightarrow{R_2 - \\frac{3}{4}R_1} \\left[\\begin{array}{ccc|c} 4 & 4 & 12 & -1 \\\\ 0 & 4 & 4 & -\\frac{1}{4} \\end{array}\\right]$$

There is a pivot in every row (no contradiction), so the system is consistent. **Yes**, $\\vec{b}$ is in $\\operatorname{span}(S)$. *(In fact, the first two vectors already span all of $\\mathbb{R}^2$.)*`,

  "lin-2026-mid-1c": `Write $c \\begin{bmatrix} 2 \\\\ -1 \\end{bmatrix} + d \\begin{bmatrix} -1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$ component by component:

$$2c - d = 1$$
$$-c + 2d = 0$$`,

  "lin-2026-mid-4": `Do Gaussian elimination without row swaps to turn $A$ into $U$, storing the multipliers in $L$:
$$A = \\begin{bmatrix} 2 & 3 & 1 \\\\ 1 & 2 & 3 \\\\ 3 & 1 & 2 \\end{bmatrix}$$

1. $l_{21} = \\frac{1}{2}$: $R_2 \\leftarrow R_2 - \\frac{1}{2}R_1 = [0,\\; \\frac{1}{2},\\; \\frac{5}{2}]$
2. $l_{31} = \\frac{3}{2}$: $R_3 \\leftarrow R_3 - \\frac{3}{2}R_1 = [0,\\; -\\frac{7}{2},\\; \\frac{1}{2}]$
3. $l_{32} = \\frac{-7/2}{1/2} = -7$: $R_3 \\leftarrow R_3 - (-7)R_2 = [0,\\; 0,\\; 18]$

$$L = \\begin{bmatrix} 1 & 0 & 0 \\\\ \\frac{1}{2} & 1 & 0 \\\\ \\frac{3}{2} & -7 & 1 \\end{bmatrix}, \\quad U = \\begin{bmatrix} 2 & 3 & 1 \\\\ 0 & \\frac{1}{2} & \\frac{5}{2} \\\\ 0 & 0 & 18 \\end{bmatrix}$$`,

  "lin-2025-4b": `Notice all three vectors are multiples of $u = \\begin{bmatrix} 3 \\\\ 4 \\\\ 3 \\end{bmatrix}$:
- $\\begin{bmatrix} -24 \\\\ -32 \\\\ -24 \\end{bmatrix} = -8u$
- $\\begin{bmatrix} 12 \\\\ 16 \\\\ 12 \\end{bmatrix} = 4u$

So $\\operatorname{span}(S)$ is a **straight line through the origin** in $\\mathbb{R}^3$ in the direction of $(3, 4, 3)$.`,

  "lin-2024-4a": `Using Gaussian elimination multipliers:
- $l_{21} = 1/2$, $R_2 \\leftarrow R_2 - \\frac{1}{2}R_1 = [0,\\; 1/2,\\; 5/2]$
- $l_{31} = 3/2$, $R_3 \\leftarrow R_3 - \\frac{3}{2}R_1 = [0,\\; -7/2,\\; 1/2]$
- $l_{32} = (-7/2)/(1/2) = -7$, $R_3 \\leftarrow R_3 + 7R_2 = [0,\\; 0,\\; 18]$

$$L = \\begin{bmatrix} 1 & 0 & 0 \\\\ \\frac{1}{2} & 1 & 0 \\\\ \\frac{3}{2} & -7 & 1 \\end{bmatrix}, \\quad U = \\begin{bmatrix} 2 & 3 & 1 \\\\ 0 & \\frac{1}{2} & \\frac{5}{2} \\\\ 0 & 0 & 18 \\end{bmatrix}$$`,

  "lin-2024-5b": `Apply **Gram-Schmidt** to the columns $a_1 = (1,-1,0)^T$, $a_2 = (2,0,-2)^T$, $a_3 = (3,-3,3)^T$:

1. **First vector:** $\\|a_1\\| = \\sqrt{2}$, so $q_1 = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 \\\\ -1 \\\\ 0 \\end{bmatrix}$.
2. **Second vector:** $r_{12} = q_1 \\cdot a_2 = \\sqrt{2}$.
   $u_2 = a_2 - \\sqrt{2}q_1 = \\begin{bmatrix} 1 \\\\ 1 \\\\ -2 \\end{bmatrix}$, $\\|u_2\\| = \\sqrt{6}$, so $q_2 = \\frac{1}{\\sqrt{6}} \\begin{bmatrix} 1 \\\\ 1 \\\\ -2 \\end{bmatrix}$.
3. **Third vector:** $r_{13} = q_1 \\cdot a_3 = 3\\sqrt{2}$, $r_{23} = q_2 \\cdot a_3 = -\\sqrt{6}$.
   $u_3 = a_3 - 3\\sqrt{2}q_1 + \\sqrt{6}q_2 = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$, $\\|u_3\\| = \\sqrt{3}$, so $q_3 = \\frac{1}{\\sqrt{3}} \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$.

$$Q = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}} & \\frac{1}{\\sqrt{3}} \\\\ -\\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{6}} & \\frac{1}{\\sqrt{3}} \\\\ 0 & -\\frac{2}{\\sqrt{6}} & \\frac{1}{\\sqrt{3}} \\end{bmatrix}, \\quad R = \\begin{bmatrix} \\sqrt{2} & \\sqrt{2} & 3\\sqrt{2} \\\\ 0 & \\sqrt{6} & -\\sqrt{6} \\\\ 0 & 0 & \\sqrt{3} \\end{bmatrix}$$`,

  "lin-2025-6b": `Apply **Gram-Schmidt** to $a_1 = (1,0,1)^T$, $a_2 = (2,1,0)^T$, $a_3 = (0,1,1)^T$:

1. $\\|a_1\\| = \\sqrt{2}$, so $q_1 = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 \\\\ 0 \\\\ 1 \\end{bmatrix}$.
2. $r_{12} = q_1 \\cdot a_2 = \\sqrt{2}$. $u_2 = a_2 - (1,0,1)^T = (1,1,-1)^T$, $\\|u_2\\| = \\sqrt{3}$, so $q_2 = \\frac{1}{\\sqrt{3}} \\begin{bmatrix} 1 \\\\ 1 \\\\ -1 \\end{bmatrix}$.
3. $r_{13} = q_1 \\cdot a_3 = \\frac{1}{\\sqrt{2}}$, $r_{23} = q_2 \\cdot a_3 = 0$.
   $u_3 = a_3 - \\left(\\frac{1}{2}, 0, \\frac{1}{2}\\right)^T = \\left(-\\frac{1}{2}, 1, \\frac{1}{2}\\right)^T$, $\\|u_3\\| = \\frac{\\sqrt{6}}{2}$, so $q_3 = \\frac{1}{\\sqrt{6}} \\begin{bmatrix} -1 \\\\ 2 \\\\ 1 \\end{bmatrix}$.

$$Q = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{3}} & -\\frac{1}{\\sqrt{6}} \\\\ 0 & \\frac{1}{\\sqrt{3}} & \\frac{2}{\\sqrt{6}} \\\\ \\frac{1}{\\sqrt{2}} & -\\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{6}} \\end{bmatrix}, \\quad R = \\begin{bmatrix} \\sqrt{2} & \\sqrt{2} & \\frac{1}{\\sqrt{2}} \\\\ 0 & \\sqrt{3} & 0 \\\\ 0 & 0 & \\frac{\\sqrt{6}}{2} \\end{bmatrix}$$`,

  "lin-2024-5a": `Fit $y = a + bx + cx^2$ using least squares ($A^T A \\hat{x} = A^T y$) for $(0,1), (1,0), (2,1), (3,2)$:

$$A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & 9 \\end{bmatrix}, \\quad y = \\begin{bmatrix} 1 \\\\ 0 \\\\ 1 \\\\ 2 \\end{bmatrix}$$
$$A^TA = \\begin{bmatrix} 4 & 6 & 14 \\\\ 6 & 14 & 36 \\\\ 14 & 36 & 98 \\end{bmatrix}, \\quad A^Ty = \\begin{bmatrix} 4 \\\\ 8 \\\\ 22 \\end{bmatrix}$$

Solving gives $a = \\frac{9}{10} = 0.9$, $b = -\\frac{11}{10} = -1.1$, $c = \\frac{1}{2} = 0.5$:
$$y = 0.9 - 1.1x + 0.5x^2$$`,

  "lin-2025-6a": `Fit $y = a + bx + cx^2$ using least squares ($A^TA \\hat{x} = A^Ty$) for $(-1,3), (0,1), (1,0), (2,1), (3,3)$:

$$A^TA = \\begin{bmatrix} 5 & 5 & 15 \\\\ 5 & 15 & 35 \\\\ 15 & 35 & 99 \\end{bmatrix}, \\quad A^Ty = \\begin{bmatrix} 8 \\\\ 8 \\\\ 34 \\end{bmatrix}$$

Solving gives $a = \\frac{31}{35}$, $b = -\\frac{10}{7}$, $c = \\frac{5}{7}$:
$$y = \\frac{31}{35} - \\frac{10}{7}x + \\frac{5}{7}x^2$$`,

  "lin-2024-6a": `Write $w$ as a linear combination of the eigenvectors $u$ and $v$:
$$c_1 \\begin{bmatrix} 1 \\\\ 0 \\\\ -1 \\end{bmatrix} + c_2 \\begin{bmatrix} 2 \\\\ 1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 7 \\\\ 2 \\\\ -3 \\end{bmatrix}$$
From row 2: $c_2 = 2$. From row 3: $-c_1 = -3 \\implies c_1 = 3$. Check row 1: $3 + 4 = 7$ (matches!).

So $w = 3u + 2v$. Since $Au = 2u$ and $Av = -v$:
$$A^5w = 3(2^5)u + 2(-1)^5v = 96 \\begin{bmatrix} 1 \\\\ 0 \\\\ -1 \\end{bmatrix} - 2 \\begin{bmatrix} 2 \\\\ 1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 92 \\\\ -2 \\\\ -96 \\end{bmatrix}$$`,

  "lin-2024-6b": `Since $\\lambda = 3$ is an eigenvalue of $A = \\begin{bmatrix} a & -1 \\\\ 1 & 4 \\end{bmatrix}$:
$$\\det(A - 3I) = \\det \\begin{bmatrix} a-3 & -1 \\\\ 1 & 1 \\end{bmatrix} = (a - 3) + 1 = 0 \\implies \\mathbf{a = 2}$$

Check the trace: $\\operatorname{tr}(A) = 2 + 4 = 6 = \\lambda_1 + \\lambda_2$.
Since $\\lambda_1 = 3$, the second eigenvalue is $\\lambda_2 = 6 - 3 = 3$.

So **no**, $A$ does not have any eigenvalue other than $3$ (it is repeated with algebraic multiplicity 2).`,

  "lin-2024-7a": `Find the characteristic polynomial of $A = \\begin{bmatrix} 1 & 0 & -2 \\\\ 0 & 5 & 0 \\\\ -2 & 0 & 4 \\end{bmatrix}$:
$$\\det(A - \\lambda I) = (5 - \\lambda)\\left[(1-\\lambda)(4-\\lambda) - 4\\right] = (5 - \\lambda)(\\lambda^2 - 5\\lambda) = -\\lambda(\\lambda - 5)^2 = 0$$

Eigenvalues: $\\lambda = 0$ and $\\lambda = 5$ (repeated).

- **For $\\lambda = 0$:** $x - 2z = 0, 5y = 0 \\implies v_1 = \\begin{bmatrix} 2 \\\\ 0 \\\\ 1 \\end{bmatrix}$.
- **For $\\lambda = 5$:** $-4x - 2z = 0 \\implies z = -2x$, and $y$ is free $\\implies v_2 = \\begin{bmatrix} 1 \\\\ 0 \\\\ -2 \\end{bmatrix}$, $v_3 = \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\end{bmatrix}$.`,

  "lin-2025-4c": `Compute $\\det(A - \\lambda I) = 0$ for $A = \\begin{bmatrix} -2 & -4 & -2 \\\\ 0 & 2 & 2 \\\\ -3 & -4 & -1 \\end{bmatrix}$:
$$-\\lambda^3 - \\lambda^2 + 2\\lambda = -\\lambda(\\lambda + 2)(\\lambda - 1) = 0$$

Eigenvalues (all distinct, so **AM = 1 and GM = 1** for each):

- **$\\lambda = -2$:** solve $(A + 2I)v = 0 \\implies v_1 = \\begin{bmatrix} 2 \\\\ -1 \\\\ 2 \\end{bmatrix}$. (AM = 1, GM = 1)
- **$\\lambda = 0$:** solve $Av = 0 \\implies v_2 = \\begin{bmatrix} 1 \\\\ -1 \\\\ 1 \\end{bmatrix}$. (AM = 1, GM = 1)
- **$\\lambda = 1$:** solve $(A - I)v = 0 \\implies v_3 = \\begin{bmatrix} -2 \\\\ 2 \\\\ -1 \\end{bmatrix}$. (AM = 1, GM = 1)`,

  "lin-2025-7": `**(a) Eigenvalues & eigenvectors:**
$$\\det(A - \\lambda I) = (0.8 - \\lambda)(0.7 - \\lambda) - 0.06 = \\lambda^2 - 1.5\\lambda + 0.5 = (\\lambda - 1)(\\lambda - 0.5) = 0$$
- **$\\lambda_1 = 1$:** $-0.2x + 0.3y = 0 \\implies v_1 = \\begin{bmatrix} 3 \\\\ 2 \\end{bmatrix}$.
- **$\\lambda_2 = 0.5$:** $0.3x + 0.3y = 0 \\implies v_2 = \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}$.

**(b) Diagonalization $A = X \\Lambda X^{-1}$:**
$$X = \\begin{bmatrix} 3 & 1 \\\\ 2 & -1 \\end{bmatrix}, \\quad \\Lambda = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0.5 \\end{bmatrix}, \\quad X^{-1} = \\frac{1}{-5} \\begin{bmatrix} -1 & -1 \\\\ -2 & 3 \\end{bmatrix} = \\frac{1}{5} \\begin{bmatrix} 1 & 1 \\\\ 2 & -3 \\end{bmatrix}$$

**(c) Limit $\\lim_{k \\to \\infty} A^k$:**
Since $(0.5)^k \\to 0$:
$$\\lim_{k \\to \\infty} A^k = X \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} X^{-1} = \\frac{1}{5} \\begin{bmatrix} 3 & 1 \\\\ 2 & -1 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix} = \\begin{bmatrix} 0.6 & 0.6 \\\\ 0.4 & 0.4 \\end{bmatrix}$$`,
};
