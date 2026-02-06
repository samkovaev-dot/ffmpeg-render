import express from "express";
import { exec } from "child_process";

const app = express();
app.use(express.json());

app.post("/render", (req, res) => {
  const text = req.body.text || "Текст";
  
  const cmd = `
  ffmpeg -i input.mp4 -vf "
  scale=1080:1920:force_original_aspect_ratio=increase,
  crop=1080:1920,
  drawbox=x=0:y=1600:w=1080:h=240:color=white@1:t=fill,
  drawtext=text='${text}':x=(w-text_w)/2:y=1680:fontsize=60:fontcolor=black
  " output.mp4
  `;

  exec(cmd, (error) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }
    res.json({ status: "ok" });
  });
});

app.listen(3000, () => console.log("FFmpeg server running"));
