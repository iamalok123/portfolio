// Five problems whose key idea carries over to many others.
// Every solution is compiled and run against small cases in scripts/check-solutions.mjs.
export const solutions = [
  {
    id: 239,
    title: 'Sliding Window Maximum',
    href: 'https://leetcode.com/problems/sliding-window-maximum/',
    idea: 'If a newer number is at least as big as an older one, the older one can never be the maximum again. Throw it away.',
    why: 'Keep a queue of positions whose values only go down. The front is always the answer for the current window.',
    trap: 'Storing values instead of positions. Without positions you can’t tell when the front has left the window.',
    cost: 'O(n) time: each position enters and leaves the queue once.',
    code: `vector<int> maxSlidingWindow(vector<int>& a, int k) {
    deque<int> q;                                  // positions, values falling
    vector<int> best;
    for (int i = 0; i < (int)a.size(); i++) {
        while (!q.empty() && a[q.back()] <= a[i]) q.pop_back();
        q.push_back(i);
        if (q.front() <= i - k) q.pop_front();     // left the window
        if (i >= k - 1) best.push_back(a[q.front()]);
    }
    return best;
}`,
  },
  {
    id: 410,
    title: 'Split Array Largest Sum',
    href: 'https://leetcode.com/problems/split-array-largest-sum/',
    idea: 'Don’t search for the split. Search for the answer.',
    why: 'If every part can stay under some limit, it can also stay under any larger one. That yes-or-no pattern is all binary search needs.',
    trap: 'Starting the search at zero. The limit can never be smaller than the largest single number.',
    cost: 'O(n log S), where S is the sum of the array.',
    code: `int splitArray(vector<int>& a, int k) {
    int lo = *max_element(a.begin(), a.end());
    int hi = accumulate(a.begin(), a.end(), 0);
    while (lo < hi) {
        int limit = lo + (hi - lo) / 2, parts = 1, sum = 0;
        for (int x : a) {
            if (sum + x > limit) { parts++; sum = 0; }
            sum += x;
        }
        if (parts <= k) hi = limit;                // fits, try smaller
        else lo = limit + 1;
    }
    return lo;
}`,
  },
  {
    id: 778,
    title: 'Swim in Rising Water',
    href: 'https://leetcode.com/problems/swim-in-rising-water/',
    idea: 'It is a shortest-path problem where the cost of a path is its highest cell, not its total.',
    why: 'Dijkstra still works, because adding a cell can never lower that maximum. The first time the corner is reached, the answer is final.',
    trap: 'Adding heights together out of habit. The code compiles and gives a believable wrong answer.',
    cost: 'O(n² log n) for an n by n grid.',
    code: `int swimInWater(vector<vector<int>>& g) {
    int n = g.size();
    using State = tuple<int, int, int>;            // highest so far, row, column
    priority_queue<State, vector<State>, greater<State>> pq;
    vector<vector<bool>> seen(n, vector<bool>(n, false));
    pq.push(make_tuple(g[0][0], 0, 0));
    seen[0][0] = true;
    int step[] = {0, 1, 0, -1, 0};
    while (!pq.empty()) {
        int high, r, c;
        tie(high, r, c) = pq.top();
        pq.pop();
        if (r == n - 1 && c == n - 1) return high;
        for (int d = 0; d < 4; d++) {
            int y = r + step[d], x = c + step[d + 1];
            if (y < 0 || x < 0 || y >= n || x >= n || seen[y][x]) continue;
            seen[y][x] = true;
            pq.push(make_tuple(max(high, g[y][x]), y, x));
        }
    }
    return -1;
}`,
  },
  {
    id: 42,
    title: 'Trapping Rain Water',
    href: 'https://leetcode.com/problems/trapping-rain-water/',
    idea: 'Water above a bar depends only on the lower of the two walls around it.',
    why: 'Walk in from both ends and always move the side with the lower wall. That wall alone already decides how much water sits there.',
    trap: 'Finding the tallest bar on each side for every position. It is correct, but it repeats the same work n times.',
    cost: 'O(n) time and constant space.',
    code: `int trap(vector<int>& h) {
    int l = 0, r = (int)h.size() - 1;
    int left = 0, right = 0, water = 0;            // tallest wall on each side
    while (l < r) {
        left = max(left, h[l]);
        right = max(right, h[r]);
        if (left < right) water += left - h[l++];
        else water += right - h[r--];
    }
    return water;
}`,
  },
  {
    id: 52,
    title: 'N-Queens II',
    href: 'https://leetcode.com/problems/n-queens-ii/',
    idea: 'Three numbers can hold every attacked square: one for columns and one for each diagonal direction.',
    why: 'Moving down a row shifts one diagonal set left and the other right. Checking a square becomes a single AND.',
    trap: 'Forgetting to cut the shifted bits to n columns, so queens get placed off the board.',
    cost: 'Still exponential, but each step is a handful of bit operations.',
    code: `int place(int full, int cols, int left, int right) {
    if (cols == full) return 1;
    int count = 0;
    int open = full & ~(cols | left | right);
    while (open) {
        int queen = open & -open;                  // lowest free column
        open -= queen;
        count += place(full, cols | queen, (left | queen) << 1, (right | queen) >> 1);
    }
    return count;
}

int totalNQueens(int n) {
    return place((1 << n) - 1, 0, 0, 0);
}`,
  },
] as const
