import { createClient } from '@supabase/supabase-js'

// ASEGURATE DE:
// 1. Que no haya espacios raros.
// 2. Que la URL empiece con https://
// 3. Que la Key sea la que dice "anon" y "public".
const supabaseUrl = 'https://owmkksbroyocmxzbiwye.supabase.co' 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im93bWtrc2Jyb3lvY214emJpd3llIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzOTg5NDcsImV4cCI6MjA5MTk3NDk0N30.EynE1nbXz24y-iyvFO-AxdMKzZXYZC8tKfDUg5T8Vt8'

export const supabase = createClient(supabaseUrl, supabaseKey)