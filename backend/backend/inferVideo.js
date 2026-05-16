const { spawn } = require("child_process");
const path = require("path");

function inferVideo(input) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(__dirname, "../deepfake api/infer_video.py");
    console.log('Script path:', scriptPath);
    console.log('Input:', input);

    const py = spawn("py", [scriptPath, input]);

    let output = "";
    let error = "";

    py.stdout.on("data", data => {
      console.log('Python stdout:', data.toString());
      output += data.toString();
    });

    py.stderr.on("data", data => {
      console.log('Python stderr:', data.toString());
      error += data.toString();
    });

    py.on("close", code => {
      console.log('Python process exited with code:', code);
      console.log('Full output:', output);
      console.log('Full error:', error);
      try {
        const result = JSON.parse(output.trim());
        resolve(result);
      } catch (err) {
        reject(new Error(`Failed to parse AI response: ${err.message}. Output: ${output}. Error: ${error}`));
      }
    });

    py.on("error", (spawnError) => {
      console.log('Spawn error:', spawnError);
      reject(new Error(`Spawn error: ${spawnError.message}`));
    });
  });
}

module.exports = inferVideo;
