$ErrorActionPreference = 'Stop'
function Test-LocalPort([int]$Port) {
    $client = New-Object System.Net.Sockets.TcpClient
    try {
        $client.Connect('127.0.0.1', $Port)
        return $true
    } catch {
        return $false
    } finally {
        $client.Dispose()
    }
}
$projectRoot = Split-Path -Parent $PSScriptRoot
$phpBinary = 'C:\xampp\php\php.exe'
$mysqlBinary = 'C:\xampp\mysql\bin\mysqld.exe'
$backendRoot = Join-Path $projectRoot 'backend'
$envFile = Join-Path $backendRoot '.env'
$router = '../vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php'
if (!(Test-Path -LiteralPath $phpBinary)) { throw 'XAMPP PHP was not found.' }
if (!(Test-Path -LiteralPath $envFile)) { throw 'The backend .env file is missing.' }
if (!(Test-Path -LiteralPath (Join-Path "$backendRoot/public" $router))) { throw 'Laravel dependencies are missing.' }
$portLine = Get-Content -LiteralPath $envFile | Select-String '^DB_PORT=(\d+)$' | Select-Object -First 1
$port = if ($portLine) { [int]$portLine.Matches[0].Groups[1].Value } else { 3306 }
if (!(Test-LocalPort $port)) {
    if ($port -ne 3307 -or !(Test-Path -LiteralPath "$backendRoot/storage/mysql/mysql")) {
        throw "MySQL is not listening on port $port. Start MySQL in XAMPP first."
    }
    Start-Process -FilePath $mysqlBinary -WindowStyle Hidden -ArgumentList '--no-defaults','--basedir=C:/xampp/mysql',"--datadir=$projectRoot/backend/storage/mysql",'--port=3307','--bind-address=127.0.0.1' -RedirectStandardOutput "$projectRoot/backend/storage/logs/mysql-out.log" -RedirectStandardError "$projectRoot/backend/storage/logs/mysql-error.log"
}
if (!(Test-LocalPort 8000)) {
    Start-Process -FilePath $phpBinary -WindowStyle Hidden -WorkingDirectory "$backendRoot/public" -ArgumentList '-d','upload_max_filesize=20M','-d','post_max_size=24M','-S','127.0.0.1:8000',$router -RedirectStandardOutput "$backendRoot/storage/logs/server-out.log" -RedirectStandardError "$backendRoot/storage/logs/server-error.log"
}
Write-Output "Laravel: http://127.0.0.1:8000 | CMS database port: $port"
Write-Output 'Website/admin: http://localhost:3000/admin (run npm.cmd run dev if not already running).'
