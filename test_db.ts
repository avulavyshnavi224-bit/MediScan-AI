
import { supabase } from "./src/integrations/supabase/client";

async function testTable() {
  const { data, error } = await supabase.from('medical_records').select('*').limit(1);
  if (error) {
    console.log("Error querying medical_records:", error.message);
  } else {
    console.log("Successfully queried medical_records");
  }
}

testTable();
