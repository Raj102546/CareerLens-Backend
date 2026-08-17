const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKEY = process.env.SUPABASE_ROLE_KEY;

if (!supabaseKEY || !supabaseUrl) {
  console.log("invalid path");
  throw new Error("Missing Supabase environment variables");
}

const supabase = createClient(supabaseUrl, supabaseKEY);

module.exports = supabase;
