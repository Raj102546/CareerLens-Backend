const pool = require("../../config/pool");

const getParsedText = async(uploadId)=>{
    const {rows} = await pool.query("SELECT parsed_text FROM upload_resume WHERE ID = $1", [uploadId]);

    if(rows.length == 0){
        throw new Error("Please upload the resume");
    }

    if(!rows[0].parsed_text){
        throw new Error("This resume could not be parsed. Please re-upload.");
    }
    return rows[0].parsed_text;
}

module.exports = {getParsedText};
