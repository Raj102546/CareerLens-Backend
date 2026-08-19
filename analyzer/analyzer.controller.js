const { PDFParse } = require("pdf-parse");
const pool = require("../config/pool");
const supabase = require("../config/supabase");
const { randomUUID } = require("crypto");
const Groq = require("groq-sdk");
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const { SYSTEM_PROMPT } = require("./llm/system.prompt");
const { getParsedText } = require("./llm/prompt");

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(401).json({ message: "No file uploaded" });
    }

    const fileExt = req.file.originalname.split(".").pop();
    const storagePath = `resumes/${randomUUID()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("resumes")
      .upload(storagePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

    if (uploadError) throw uploadError;

    const filename = req.file.originalname;
    let text = null;
    try {
      const parse = new PDFParse({ data: req.file.buffer });
      const result = await parse.getText();
      await parse.destroy();
      text = result.text;
    } catch (parseErr) {
      console.error("PDF parse failed:", parseErr.message);
    }

    const { rows } = await pool.query(
      "INSERT INTO upload_resume (user_id, filename, storage_path, parsed_text) VALUES ($1, $2, $3, $4) RETURNING id",
      [req.user?.id ?? null, filename, storagePath, text],
    );

    res.status(201).json({ id: rows[0].id, storagePath });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAnalysis = async (req, res) => {
  try {
    const parsedText = await getParsedText(req.params.id);
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: `Analyze this cv ${parsedText}`,
        },
      ],
      model: "openai/gpt-oss-120b",
      temperature: 0.2,
      max_completion_tokens: 2048,
      top_p: 1,
      stream: false,
      stop: null,
    });
    const result = chatCompletion.choices[0].message.content;
    res.json({success : true, result : JSON.parse(result)});
  } catch (error) {
    console.log(error.message);
    res.status(500).send(error.message);
  }
};
