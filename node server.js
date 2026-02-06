import express from "express";
import { exec } from "child_process";

const app = express();
app.use(express.json());

app.post("/render", (req, res) => {
  const { videoPath, text, output } = req.body;

  const command = `
    ffmpeg -i ${videoPath} \
    -vf "drawbox=x=50:y=50:w=800:h=200:color=white@1:t=fill,
         drawtext=text='${text}':x=100:y=120:fontsize=48:fontcolor=black" \
    ${output}
  `;

  exec(command, (error) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }
    res.json({ status: "ok", file: output });
  });
});

app.listen(3000, () => console.log("FFmpeg server running"));
