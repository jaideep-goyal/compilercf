const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Create temp directory if it doesn't exist
const tempDir = path.join(__dirname, "temp");
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir);
}

// Clean temp files older than 1 hour
function cleanTempFiles() {
  const files = fs.readdirSync(tempDir);
  const now = Date.now();
  files.forEach((file) => {
    const filePath = path.join(tempDir, file);
    const stats = fs.statSync(filePath);
    if (now - stats.mtimeMs > 3600000) {
      // 1 hour
      fs.unlinkSync(filePath);
    }
  });
}

setInterval(cleanTempFiles, 600000); // Clean every 10 minutes

// Execute code endpoint
app.post("/execute", async (req, res) => {
  const { code, language, input } = req.body;
  const timestamp = Date.now();
  const fileId = `code_${timestamp}`;

  try {
    let result;

    switch (language) {
      case "python":
        result = await executePython(code, input, fileId);
        break;
      case "cpp":
        result = await executeCpp(code, input, fileId);
        break;
      case "java":
        result = await executeJava(code, input, fileId);
        break;
      default:
        return res.status(400).json({ error: "Unsupported language" });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: error.message,
      output: "",
      executionTime: 0,
    });
  }
});

// Execute Python code
function executePython(code, input, fileId) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(tempDir, `${fileId}.py`);
    const inputPath = path.join(tempDir, `${fileId}_input.txt`);

    fs.writeFileSync(filePath, code);
    if (input) {
      fs.writeFileSync(inputPath, input);
    }

    const startTime = Date.now();
    const command = input
      ? `python "${filePath}" < "${inputPath}"`
      : `python "${filePath}"`;

    exec(
      command,
      { timeout: 10000, maxBuffer: 1024 * 1024 },
      (error, stdout, stderr) => {
        const executionTime = Date.now() - startTime;

        // Cleanup
        try {
          fs.unlinkSync(filePath);
          if (input) fs.unlinkSync(inputPath);
        } catch (e) {}

        if (error && error.killed) {
          reject(new Error("Time Limit Exceeded (10s)"));
        } else if (stderr && !stdout) {
          reject(new Error(stderr));
        } else {
          resolve({
            output: stdout || stderr,
            error: stderr && stdout ? stderr : null,
            executionTime: executionTime,
          });
        }
      }
    );
  });
}

// Execute C++ code
function executeCpp(code, input, fileId) {
  return new Promise((resolve, reject) => {
    const sourceFile = path.join(tempDir, `${fileId}.cpp`);
    const exeFile = path.join(tempDir, `${fileId}.exe`);
    const inputPath = path.join(tempDir, `${fileId}_input.txt`);

    fs.writeFileSync(sourceFile, code);
    if (input) {
      fs.writeFileSync(inputPath, input);
    }

    // Compile
    exec(
      `g++ "${sourceFile}" -o "${exeFile}" -std=c++17`,
      { timeout: 15000 },
      (compileError, compileStdout, compileStderr) => {
        if (compileError) {
          // Cleanup
          try {
            fs.unlinkSync(sourceFile);
            if (input) fs.unlinkSync(inputPath);
          } catch (e) {}

          reject(new Error(compileStderr || "Compilation failed"));
          return;
        }

        // Execute
        const startTime = Date.now();
        const command = input
          ? `"${exeFile}" < "${inputPath}"`
          : `"${exeFile}"`;

        exec(
          command,
          { timeout: 10000, maxBuffer: 1024 * 1024 },
          (error, stdout, stderr) => {
            const executionTime = Date.now() - startTime;

            // Cleanup
            try {
              fs.unlinkSync(sourceFile);
              fs.unlinkSync(exeFile);
              if (input) fs.unlinkSync(inputPath);
            } catch (e) {}

            if (error && error.killed) {
              reject(new Error("Time Limit Exceeded (10s)"));
            } else if (stderr && !stdout) {
              reject(new Error(stderr));
            } else {
              resolve({
                output: stdout || stderr,
                error: stderr && stdout ? stderr : null,
                executionTime: executionTime,
              });
            }
          }
        );
      }
    );
  });
}

// Execute Java code
function executeJava(code, input, fileId) {
  return new Promise((resolve, reject) => {
    // Extract class name from code
    const classNameMatch = code.match(/public\s+class\s+(\w+)/);
    if (!classNameMatch) {
      reject(new Error("No public class found. Please define a public class."));
      return;
    }

    const className = classNameMatch[1];
    const sourceFile = path.join(tempDir, `${className}.java`);
    const inputPath = path.join(tempDir, `${fileId}_input.txt`);

    fs.writeFileSync(sourceFile, code);
    if (input) {
      fs.writeFileSync(inputPath, input);
    }

    // Compile
    exec(
      `javac "${sourceFile}"`,
      { timeout: 15000, cwd: tempDir },
      (compileError, compileStdout, compileStderr) => {
        if (compileError) {
          // Cleanup
          try {
            fs.unlinkSync(sourceFile);
            if (input) fs.unlinkSync(inputPath);
          } catch (e) {}

          reject(new Error(compileStderr || "Compilation failed"));
          return;
        }

        // Execute
        const startTime = Date.now();
        const command = input
          ? `java -cp "${tempDir}" ${className} < "${inputPath}"`
          : `java -cp "${tempDir}" ${className}`;

        exec(
          command,
          { timeout: 10000, maxBuffer: 1024 * 1024 },
          (error, stdout, stderr) => {
            const executionTime = Date.now() - startTime;

            // Cleanup
            try {
              fs.unlinkSync(sourceFile);
              fs.unlinkSync(path.join(tempDir, `${className}.class`));
              if (input) fs.unlinkSync(inputPath);
            } catch (e) {}

            if (error && error.killed) {
              reject(new Error("Time Limit Exceeded (10s)"));
            } else if (stderr && !stdout) {
              reject(new Error(stderr));
            } else {
              resolve({
                output: stdout || stderr,
                error: stderr && stdout ? stderr : null,
                executionTime: executionTime,
              });
            }
          }
        );
      }
    );
  });
}

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Code Arena Server Started!`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(
    `\n💡 Open http://localhost:${PORT}/index.html in your browser\n`
  );
});
