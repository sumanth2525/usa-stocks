# Start Ngrok and display the URL
Write-Host "Starting Ngrok..." -ForegroundColor Green
Start-Process -NoNewWindow ngrok -ArgumentList "http","5174"
Start-Sleep -Seconds 5

try {
    $tunnels = Invoke-RestMethod -Uri "http://localhost:4040/api/tunnels" -ErrorAction Stop
    if ($tunnels.tunnels) {
        $httpsUrl = ($tunnels.tunnels | Where-Object { $_.proto -eq 'https' }).public_url
        if ($httpsUrl) {
            Write-Host "`n========================================" -ForegroundColor Cyan
            Write-Host "MOBILE ACCESS URL:" -ForegroundColor Yellow
            Write-Host $httpsUrl -ForegroundColor Green
            Write-Host "========================================`n" -ForegroundColor Cyan
            Write-Host "Copy this URL and open it on your mobile device!" -ForegroundColor White
        }
    }
} catch {
    Write-Host "`nNgrok is starting. Please:" -ForegroundColor Yellow
    Write-Host "1. Open http://localhost:4040 in your browser" -ForegroundColor White
    Write-Host "2. Copy the HTTPS URL shown there" -ForegroundColor White
    Write-Host "3. Use that URL on your mobile device`n" -ForegroundColor White
}
