// Compiles the C++ shown on /dsa and runs it against small cases.
//   node scripts/check-solutions.mjs      (needs g++)
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { solutions } from '../content/solutions.ts'

const dir = mkdtempSync(path.join(tmpdir(), 'solutions-'))
const main = `
int brute_split(vector<int>& a, int i, int k){ int n=a.size(); if(k==1) return accumulate(a.begin()+i,a.end(),0); int best=INT_MAX,s=0; for(int j=i;j<=n-k;j++){ s+=a[j]; best=min(best,max(s,brute_split(a,j+1,k-1))); } return best; }
int brute_trap(vector<int>& h){ int w=0; for(int i=0;i<(int)h.size();i++){ int l=*max_element(h.begin(),h.begin()+i+1), r=*max_element(h.begin()+i,h.end()); w+=min(l,r)-h[i]; } return w; }
bool reach(vector<vector<int> >& g,int t,int r,int c,vector<vector<int> >& s){ int n=g.size(); if(r<0||c<0||r>=n||c>=n||s[r][c]||g[r][c]>t) return false; s[r][c]=1; if(r==n-1&&c==n-1) return true; return reach(g,t,r+1,c,s)||reach(g,t,r-1,c,s)||reach(g,t,r,c+1,s)||reach(g,t,r,c-1,s); }
int main(){
  srand(7);
  for(int round=0;round<4000;round++){
    int n=1+rand()%9, k=1+rand()%n; vector<int> a(n); for(int i=0;i<n;i++) a[i]=rand()%12;
    vector<int> w; for(int i=0;i+k<=n;i++) w.push_back(*max_element(a.begin()+i,a.begin()+i+k));
    assert(maxSlidingWindow(a,k)==w); assert(splitArray(a,k)==brute_split(a,0,k)); assert(trap(a)==brute_trap(a));
    int m=1+rand()%4; vector<int> p(m*m); for(int i=0;i<m*m;i++) p[i]=i; for(int i=m*m-1;i>0;i--) swap(p[i],p[rand()%(i+1)]);
    vector<vector<int> > g(m,vector<int>(m)); for(int i=0;i<m*m;i++) g[i/m][i%m]=p[i];
    int t=0; while(true){ vector<vector<int> > s(m,vector<int>(m,0)); if(reach(g,t,0,0,s)) break; t++; }
    assert(swimInWater(g)==t);
  }
  int q[]={1,0,0,2,10,4,40,92}; for(int i=0;i<8;i++) assert(totalNQueens(i+1)==q[i]);
  puts("all five solutions agree with brute force");
}`
try {
  const src = path.join(dir, 'all.cpp')
  const exe = path.join(dir, 'all.exe')
  writeFileSync(src, `#include <algorithm>\n#include <cassert>\n#include <climits>\n#include <cstdio>\n#include <cstdlib>\n#include <deque>\n#include <functional>\n#include <numeric>\n#include <queue>\n#include <tuple>\n#include <vector>\nusing namespace std;\n${solutions.map((s) => s.code).join('\n\n')}\n${main}`)
  execFileSync('g++', ['-std=c++11', '-O1', '-Wall', src, '-o', exe], { stdio: 'inherit' })
  execFileSync(exe, { stdio: 'inherit' })
} finally { rmSync(dir, { recursive: true, force: true }) }
