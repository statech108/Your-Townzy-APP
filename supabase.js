import 'react-native-url-polyfill/auto'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hsvijkwwxwolxesoevio.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhzdmlqa3d3eHdvbHhlc29ldmlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1NTYyNzYsImV4cCI6MjA3MDEzMjI3Nn0.7isc04_IXpYTtI5yFZFbDGH0pJxkYQZv9uriV4FuxzE'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)