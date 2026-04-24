# Sobe todos os servicos do backend no mesmo terminal
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

$jobs = @(
    Start-Job -Name "api-users"   -ScriptBlock { Set-Location $using:root\api-users;   npm run dev 2>&1 }
    Start-Job -Name "api"         -ScriptBlock { Set-Location $using:root\api;          npm run dev 2>&1 }
    Start-Job -Name "api-gateway" -ScriptBlock { Set-Location $using:root\api-gateway;  npm run dev 2>&1 }
)

Write-Host "Backend iniciado. Ctrl+C para encerrar todos os servicos." -ForegroundColor Green
Write-Host "  api        -> http://localhost:3001" -ForegroundColor Yellow
Write-Host "  api-users  -> http://localhost:3002" -ForegroundColor Yellow
Write-Host "  api-gateway-> http://localhost:3003" -ForegroundColor Yellow
Write-Host "-----------------------------------------------------------" -ForegroundColor DarkGray

$colors = @{ "api-users" = "Cyan"; "api" = "Magenta"; "api-gateway" = "Green" }

try {
    while ($true) {
        foreach ($job in $jobs) {
            $output = Receive-Job -Job $job
            foreach ($line in $output) {
                Write-Host "[$($job.Name)] $line" -ForegroundColor $colors[$job.Name]
            }
        }
        Start-Sleep -Milliseconds 200
    }
} finally {
    Write-Host "`nEncerrando servicos..." -ForegroundColor Red
    $jobs | Stop-Job
    $jobs | Remove-Job
}
