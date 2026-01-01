// Templates for Codeforces and Competitive Programming
const templates = {
  cpp: [
    {
      name: "Basic Template",
      language: "cpp",
      code: `#include <iostream>
using namespace std;

int main() {
    // Your code here
    
    return 0;
}`,
    },
    {
      name: "Codeforces Template",
      language: "cpp",
      code: `#include <bits/stdc++.h>
using namespace std;

#define ll long long
#define vi vector<int>
#define vll vector<long long>
#define pii pair<int, int>
#define pb push_back
#define mp make_pair
#define F first
#define S second
#define all(x) x.begin(), x.end()
#define fast ios_base::sync_with_stdio(false); cin.tie(NULL);

void solve() {
    // Your solution here
}

int main() {
    fast;
    int t = 1;
    cin >> t;
    while(t--) {
        solve();
    }
    return 0;
}`,
    },
    {
      name: "Advanced Template",
      language: "cpp",
      code: `#include <bits/stdc++.h>
using namespace std;

#define ll long long
#define ld long double
#define vi vector<int>
#define vll vector<long long>
#define pii pair<int, int>
#define pll pair<ll, ll>
#define pb push_back
#define mp make_pair
#define F first
#define S second
#define all(x) x.begin(), x.end()
#define rall(x) x.rbegin(), x.rend()
#define sz(x) (int)x.size()
#define rep(i, a, b) for(int i = a; i < b; i++)
#define rrep(i, a, b) for(int i = a; i >= b; i--)
#define MOD 1000000007
#define INF 1e18
#define fast ios_base::sync_with_stdio(false); cin.tie(NULL); cout.tie(NULL);

void solve() {
    // Your solution here
}

int main() {
    fast;
    int t = 1;
    cin >> t;
    while(t--) {
        solve();
    }
    return 0;
}`,
    },
    {
      name: "Graph Template",
      language: "cpp",
      code: `#include <bits/stdc++.h>
using namespace std;

#define ll long long
#define vi vector<int>
#define vvi vector<vector<int>>
#define pb push_back
#define all(x) x.begin(), x.end()
#define fast ios_base::sync_with_stdio(false); cin.tie(NULL);

const int MAXN = 1e5 + 5;
vvi adj(MAXN);
vector<bool> visited(MAXN, false);

void dfs(int node) {
    visited[node] = true;
    for(int neighbor : adj[node]) {
        if(!visited[neighbor]) {
            dfs(neighbor);
        }
    }
}

void bfs(int start) {
    queue<int> q;
    q.push(start);
    visited[start] = true;
    
    while(!q.empty()) {
        int node = q.front();
        q.pop();
        
        for(int neighbor : adj[node]) {
            if(!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
}

int main() {
    fast;
    int n, m;
    cin >> n >> m;
    
    for(int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].pb(v);
        adj[v].pb(u);
    }
    
    // Your code here
    
    return 0;
}`,
    },
  ],
  python: [
    {
      name: "Basic Template",
      language: "python",
      code: `# Your code here

if __name__ == "__main__":
    pass`,
    },
    {
      name: "Codeforces Template",
      language: "python",
      code: `import sys
input = sys.stdin.readline

def solve():
    # Your solution here
    pass

def main():
    t = int(input())
    for _ in range(t):
        solve()

if __name__ == "__main__":
    main()`,
    },
    {
      name: "Advanced Template",
      language: "python",
      code: `import sys
from collections import defaultdict, deque, Counter
from heapq import heappush, heappop
from bisect import bisect_left, bisect_right
from math import gcd, sqrt, ceil, floor
from itertools import combinations, permutations

input = sys.stdin.readline
MOD = 10**9 + 7
INF = float('inf')

def solve():
    # Your solution here
    pass

def main():
    t = int(input())
    for _ in range(t):
        solve()

if __name__ == "__main__":
    main()`,
    },
    {
      name: "Graph Template",
      language: "python",
      code: `import sys
from collections import defaultdict, deque
input = sys.stdin.readline

class Graph:
    def __init__(self, vertices):
        self.V = vertices
        self.adj = defaultdict(list)
        self.visited = [False] * vertices
    
    def add_edge(self, u, v):
        self.adj[u].append(v)
        self.adj[v].append(u)
    
    def dfs(self, node):
        self.visited[node] = True
        for neighbor in self.adj[node]:
            if not self.visited[neighbor]:
                self.dfs(neighbor)
    
    def bfs(self, start):
        queue = deque([start])
        self.visited[start] = True
        
        while queue:
            node = queue.popleft()
            for neighbor in self.adj[node]:
                if not self.visited[neighbor]:
                    self.visited[neighbor] = True
                    queue.append(neighbor)

def main():
    n, m = map(int, input().split())
    g = Graph(n)
    
    for _ in range(m):
        u, v = map(int, input().split())
        g.add_edge(u, v)
    
    # Your code here

if __name__ == "__main__":
    main()`,
    },
  ],
  java: [
    {
      name: "Basic Template",
      language: "java",
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        
        // Your code here
        
        sc.close();
    }
}`,
    },
    {
      name: "Codeforces Template",
      language: "java",
      code: `import java.util.*;
import java.io.*;

public class Main {
    static FastReader sc = new FastReader();
    static PrintWriter out = new PrintWriter(System.out);
    
    static void solve() {
        // Your solution here
    }
    
    public static void main(String[] args) {
        int t = sc.nextInt();
        while(t-- > 0) {
            solve();
        }
        out.close();
    }
    
    static class FastReader {
        BufferedReader br;
        StringTokenizer st;
        
        public FastReader() {
            br = new BufferedReader(new InputStreamReader(System.in));
        }
        
        String next() {
            while(st == null || !st.hasMoreElements()) {
                try {
                    st = new StringTokenizer(br.readLine());
                } catch(IOException e) {
                    e.printStackTrace();
                }
            }
            return st.nextToken();
        }
        
        int nextInt() { return Integer.parseInt(next()); }
        long nextLong() { return Long.parseLong(next()); }
        double nextDouble() { return Double.parseDouble(next()); }
        String nextLine() {
            String str = "";
            try {
                str = br.readLine();
            } catch(IOException e) {
                e.printStackTrace();
            }
            return str;
        }
    }
}`,
    },
    {
      name: "Advanced Template",
      language: "java",
      code: `import java.util.*;
import java.io.*;

public class Main {
    static FastReader sc = new FastReader();
    static PrintWriter out = new PrintWriter(System.out);
    static final long MOD = 1000000007;
    static final long INF = Long.MAX_VALUE;
    
    static void solve() {
        // Your solution here
    }
    
    public static void main(String[] args) {
        int t = sc.nextInt();
        while(t-- > 0) {
            solve();
        }
        out.close();
    }
    
    static long gcd(long a, long b) {
        return b == 0 ? a : gcd(b, a % b);
    }
    
    static long lcm(long a, long b) {
        return (a * b) / gcd(a, b);
    }
    
    static long pow(long a, long b, long mod) {
        long result = 1;
        while(b > 0) {
            if(b % 2 == 1) result = (result * a) % mod;
            a = (a * a) % mod;
            b /= 2;
        }
        return result;
    }
    
    static class FastReader {
        BufferedReader br;
        StringTokenizer st;
        
        public FastReader() {
            br = new BufferedReader(new InputStreamReader(System.in));
        }
        
        String next() {
            while(st == null || !st.hasMoreElements()) {
                try {
                    st = new StringTokenizer(br.readLine());
                } catch(IOException e) {
                    e.printStackTrace();
                }
            }
            return st.nextToken();
        }
        
        int nextInt() { return Integer.parseInt(next()); }
        long nextLong() { return Long.parseLong(next()); }
        double nextDouble() { return Double.parseDouble(next()); }
        String nextLine() {
            String str = "";
            try {
                str = br.readLine();
            } catch(IOException e) {
                e.printStackTrace();
            }
            return str;
        }
    }
}`,
    },
  ],
};

// State management
let currentLanguage = "cpp";
let currentCode = templates.cpp[0].code;
let customTemplates = JSON.parse(
  localStorage.getItem("customTemplates") || "[]"
);

// DOM Elements
const codeEditor = document.getElementById("codeEditor");
const lineNumbers = document.getElementById("lineNumbers");
const inputArea = document.getElementById("inputArea");
const outputArea = document.getElementById("outputArea");
const outputStatus = document.getElementById("outputStatus");
const runCodeBtn = document.getElementById("runCode");
const clearCodeBtn = document.getElementById("clearCode");
const clearInputBtn = document.getElementById("clearInput");
const templateList = document.getElementById("templateList");
const loadingOverlay = document.getElementById("loadingOverlay");
const themeToggle = document.getElementById("themeToggle");
const addTemplateBtn = document.getElementById("addTemplate");

// Initialize
function init() {
  loadTemplates();
  loadCodeFromStorage();
  updateLineNumbers();
  setupEventListeners();
  setupLanguageButtons();
}

// Setup event listeners
function setupEventListeners() {
  codeEditor.addEventListener("input", () => {
    updateLineNumbers();
    saveCodeToStorage();
  });

  codeEditor.addEventListener("scroll", () => {
    lineNumbers.scrollTop = codeEditor.scrollTop;
  });

  codeEditor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = codeEditor.selectionStart;
      const end = codeEditor.selectionEnd;
      codeEditor.value =
        codeEditor.value.substring(0, start) +
        "    " +
        codeEditor.value.substring(end);
      codeEditor.selectionStart = codeEditor.selectionEnd = start + 4;
    }

    // Auto-indentation on Enter key
    if (e.key === "Enter") {
      e.preventDefault();
      const start = codeEditor.selectionStart;
      const textBeforeCursor = codeEditor.value.substring(0, start);
      const currentLineStart = textBeforeCursor.lastIndexOf("\n") + 1;
      const currentLine = textBeforeCursor.substring(currentLineStart);

      // Count leading spaces/tabs
      const indentMatch = currentLine.match(/^[\s]+/);
      let indent = indentMatch ? indentMatch[0] : "";

      // Add extra indent if line ends with { or :
      const trimmedLine = currentLine.trim();
      if (trimmedLine.endsWith("{") || trimmedLine.endsWith(":")) {
        indent += "    ";
      }

      codeEditor.value =
        codeEditor.value.substring(0, start) +
        "\n" +
        indent +
        codeEditor.value.substring(start);
      codeEditor.selectionStart = codeEditor.selectionEnd =
        start + 1 + indent.length;

      updateLineNumbers();
      saveCodeToStorage();
    }
  });

  runCodeBtn.addEventListener("click", runCode);
  clearCodeBtn.addEventListener("click", clearCode);
  clearInputBtn.addEventListener("click", () => (inputArea.value = ""));
  themeToggle.addEventListener("click", toggleTheme);
  addTemplateBtn.addEventListener("click", addCustomTemplate);

  inputArea.addEventListener("input", () => {
    localStorage.setItem("input", inputArea.value);
  });

  // Load saved input
  const savedInput = localStorage.getItem("input");
  if (savedInput) inputArea.value = savedInput;
}

// Setup language buttons
function setupLanguageButtons() {
  const langButtons = document.querySelectorAll(".lang-btn");
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      langButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentLanguage = btn.dataset.lang;
      loadTemplates();
      loadCodeFromStorage();
    });
  });
}

// Load templates
function loadTemplates() {
  templateList.innerHTML = "";
  const allTemplates = [
    ...templates[currentLanguage],
    ...customTemplates.filter((t) => t.language === currentLanguage),
  ];

  allTemplates.forEach((template, index) => {
    const templateItem = document.createElement("div");
    templateItem.className = "template-item";
    if (index === 0) templateItem.classList.add("active");

    templateItem.innerHTML = `
            <div class="template-name">${template.name}</div>
            <div class="template-lang">${template.language.toUpperCase()}</div>
        `;

    templateItem.addEventListener("click", () => {
      document.querySelectorAll(".template-item").forEach((item) => {
        item.classList.remove("active");
      });
      templateItem.classList.add("active");
      codeEditor.value = template.code;
      currentCode = template.code;
      updateLineNumbers();
      saveCodeToStorage();
    });

    templateList.appendChild(templateItem);
  });
}

// Update line numbers
function updateLineNumbers() {
  const lines = codeEditor.value.split("\n").length;
  lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join(
    "\n"
  );
}

// Save code to local storage
function saveCodeToStorage() {
  const codeData = {
    cpp: localStorage.getItem("code_cpp") || templates.cpp[0].code,
    python: localStorage.getItem("code_python") || templates.python[0].code,
    java: localStorage.getItem("code_java") || templates.java[0].code,
  };
  codeData[currentLanguage] = codeEditor.value;
  localStorage.setItem(`code_${currentLanguage}`, codeEditor.value);
}

// Load code from local storage
function loadCodeFromStorage() {
  const savedCode = localStorage.getItem(`code_${currentLanguage}`);
  codeEditor.value = savedCode || templates[currentLanguage][0].code;
  currentCode = codeEditor.value;
  updateLineNumbers();
}

// Clear code
function clearCode() {
  if (confirm("Are you sure you want to clear the code?")) {
    codeEditor.value = templates[currentLanguage][0].code;
    updateLineNumbers();
    saveCodeToStorage();
  }
}

// Run code
async function runCode() {
  const code = codeEditor.value.trim();
  const input = inputArea.value;

  if (!code) {
    showOutput("Please write some code first!", "error");
    return;
  }

  loadingOverlay.classList.add("active");
  outputStatus.textContent = "";
  outputStatus.className = "output-status";

  try {
    const response = await fetch("http://localhost:3000/execute", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: code,
        language: currentLanguage,
        input: input,
      }),
    });

    const result = await response.json();

    if (response.ok) {
      showOutput(result.output || "No output", "success");
      outputStatus.textContent = `✓ Executed in ${result.executionTime}ms`;
      outputStatus.classList.add("success");
    } else {
      showOutput(result.error || "An error occurred", "error");
      outputStatus.textContent = "✗ Error";
      outputStatus.classList.add("error");
    }
  } catch (error) {
    showOutput(
      `Connection Error: ${error.message}\n\nMake sure the server is running on port 3000.`,
      "error"
    );
    outputStatus.textContent = "✗ Error";
    outputStatus.classList.add("error");
  } finally {
    loadingOverlay.classList.remove("active");
  }
}

// Show output
function showOutput(text, type) {
  outputArea.innerHTML = "";
  const pre = document.createElement("pre");
  pre.textContent = text;
  pre.style.color = type === "error" ? "var(--error)" : "var(--text-primary)";
  pre.style.margin = "0";
  outputArea.appendChild(pre);
}

// Toggle theme
function toggleTheme() {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  localStorage.setItem("theme", isLight ? "light" : "dark");
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light-theme");
}

// Add custom template
function addCustomTemplate() {
  const name = prompt("Enter template name:");
  if (!name) return;

  const code = codeEditor.value;
  const template = {
    name: name,
    language: currentLanguage,
    code: code,
  };

  customTemplates.push(template);
  localStorage.setItem("customTemplates", JSON.stringify(customTemplates));
  loadTemplates();
}

// Initialize the app
init();
