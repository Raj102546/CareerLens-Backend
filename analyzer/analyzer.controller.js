const { PDFParse } = require("pdf-parse");
const pool = require("../config/pool");
const supabase = require("../config/supabase");
const { randomUUID } = require("crypto");

async function uploadResume(req, res) {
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

    const {rows} = await pool.query(
      "INSERT INTO upload_resume (user_id, filename, storage_path, parsed_text) VALUES ($1, $2, $3, $4) RETURNING id",
      [req.user?.id ?? null, filename, storagePath, text],
    );

    res.status(201).json({id : rows[0].id, storagePath});
  } catch (error) {
    res.status(500).json({error : error.message});
  }
}

module.exports = {uploadResume};
