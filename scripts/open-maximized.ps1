# Wait for Vite server to start
Start-Sleep -Seconds 3

# Open browser maximized
$url = "http://localhost:5173"
Start-Process $url -WindowStyle Maximized
