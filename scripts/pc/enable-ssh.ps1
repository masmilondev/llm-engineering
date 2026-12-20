# Lets one trusted computer on the same network log in to this Windows PC over SSH, with a key only.
# It is how the Mac that holds this course reaches the GPU PC to run labs and audio jobs.
#
# Run in PowerShell opened with "Run as administrator", from the repository folder:
#   powershell -ExecutionPolicy Bypass -File scripts\pc\enable-ssh.ps1
# Undo everything it did:
#   powershell -ExecutionPolicy Bypass -File scripts\pc\enable-ssh.ps1 -Undo
#
# What it changes on this PC:
#   1. installs and starts Windows' own OpenSSH server (the sshd service), starting with Windows;
#   2. allows exactly one public key to log in (the one below), for this Windows account;
#   3. turns password logins over SSH off, so only that key works;
#   4. opens port 22 in the firewall for the local network only, not for the internet.

param([switch]$Undo)

$ErrorActionPreference = 'Stop'

# The public half of the Mac's key. A public key is not a secret: it only lets its owner in.
$AllowedKey = 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABgQC+puQUl3Klwbw3RLCl2P5IcuDhYyWVx866l3kLydOV8CFXWZXDR+JtvEhU7Sf1yIaF5Z//0vENBDfRLMcI9P3c2tnX5JL7Zu6wC6yPXMZT5e9/EjL28BcZzAhbFC+Tz6I/DPhDt7VvQmqQoTd0fK6cfFY6G0cf96xbbTtiW+YeSYokeHM7GILCCqYb7cu09rmyhFORI2VJMNuYnE5MRV1f6W43E2a4uS9DaztqQlT2aoI4KEaPbeSyx7i0gzzmr+bP/qUgnLi1eZMgkXFH8MDkAlrOMk93RawCMqoVUx02Od6OqRPDSmi8ItWLLy9YX4WrPI0elNocGcLWW2/GrCnDUd6+SIzf84PRc1MjlwQsV59PwxIkKngkjdBfISIbg6k0XJTilf2PPDOVtN/gL0hycqZp34STf2nQbhFVX8BeHH3tmZ1aLivAJ+CF7hggH8pOoX+sJKB9/RxjHcL1ethYefXFNDq29Qj90hzoWyghHp5jXCWaf8k1Ot+PWoirt8U= mac-of-the-course-owner'
$RuleName = 'ssh-local-subnet'
$SshData = Join-Path $env:ProgramData 'ssh'
$AdminKeys = Join-Path $SshData 'administrators_authorized_keys'
$UserKeys = Join-Path (Join-Path $env:USERPROFILE '.ssh') 'authorized_keys'
$ConfigPath = Join-Path $SshData 'sshd_config'

function Assert-Administrator {
    $principal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
    if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
        throw 'Open PowerShell with "Run as administrator" and run this again.'
    }
}

function Add-KeyLine([string]$Path) {
    $folder = Split-Path $Path
    if (-not (Test-Path $folder)) { New-Item -ItemType Directory -Force $folder | Out-Null }
    if ((Test-Path $Path) -and (Select-String -Path $Path -SimpleMatch $AllowedKey -Quiet)) { return }
    Add-Content -Path $Path -Value $AllowedKey -Encoding ascii
}

function Remove-KeyLine([string]$Path) {
    if (-not (Test-Path $Path)) { return }
    $kept = @(Get-Content $Path | Where-Object { $_ -ne $AllowedKey })
    Set-Content -Path $Path -Value $kept -Encoding ascii
}

# Puts "PasswordAuthentication no" above the first Match block, where it applies to everyone.
function Set-KeysOnly {
    $backup = "$ConfigPath.before-enable-ssh"
    if (-not (Test-Path $backup)) { Copy-Item $ConfigPath $backup }
    $lines = @(Get-Content $ConfigPath | Where-Object { $_ -notmatch '^\s*#?\s*PasswordAuthentication\s' })
    $firstMatch = $lines | Select-String -Pattern '^\s*Match\s' | Select-Object -First 1
    if ($firstMatch -and $firstMatch.LineNumber -gt 1) {
        $at = $firstMatch.LineNumber - 1
        $lines = $lines[0..($at - 1)] + 'PasswordAuthentication no' + $lines[$at..($lines.Count - 1)]
    } elseif ($firstMatch) {
        $lines = @('PasswordAuthentication no') + $lines
    } else {
        $lines += 'PasswordAuthentication no'
    }
    Set-Content -Path $ConfigPath -Value $lines -Encoding ascii
}

Assert-Administrator

if ($Undo) {
    Stop-Service sshd -ErrorAction SilentlyContinue
    Set-Service -Name sshd -StartupType Disabled -ErrorAction SilentlyContinue
    Get-NetFirewallRule -Name $RuleName -ErrorAction SilentlyContinue | Remove-NetFirewallRule
    Remove-KeyLine $AdminKeys
    Remove-KeyLine $UserKeys
    Write-Host 'Undone: the SSH server is stopped and disabled, the firewall rule and the key are removed.'
    exit 0
}

$capability = Get-WindowsCapability -Online -Name 'OpenSSH.Server*'
if (-not $capability) { throw 'This Windows does not offer the OpenSSH server feature.' }
if ($capability.State -ne 'Installed') {
    Write-Host 'Installing the OpenSSH server (this can take a minute)...'
    Add-WindowsCapability -Online -Name $capability.Name | Out-Null
}

# The first start creates the host keys and sshd_config.
Set-Service -Name sshd -StartupType Automatic
Start-Service sshd

Add-KeyLine $AdminKeys
# sshd ignores the administrators' key file unless only Administrators and SYSTEM can touch it.
icacls.exe $AdminKeys /inheritance:r /grant '*S-1-5-32-544:F' /grant '*S-1-5-18:F' | Out-Null
Add-KeyLine $UserKeys

Set-KeysOnly
Restart-Service sshd

# Windows' own rule may allow every network; replace it with one for the local network only.
Get-NetFirewallRule -Name 'OpenSSH-Server-In-TCP' -ErrorAction SilentlyContinue | Disable-NetFirewallRule
if (-not (Get-NetFirewallRule -Name $RuleName -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule -Name $RuleName -DisplayName 'SSH from the local network only' -Direction Inbound -Protocol TCP -LocalPort 22 -RemoteAddress LocalSubnet -Action Allow | Out-Null
}

$addresses = @(Get-NetIPAddress -AddressFamily IPv4 |
    Where-Object { $_.IPAddress -notlike '169.254.*' -and $_.IPAddress -ne '127.0.0.1' -and $_.InterfaceAlias -notmatch 'vEthernet|WSL|Loopback|Bluetooth' } |
    Select-Object -ExpandProperty IPAddress)

Write-Host ''
Write-Host 'Done. The SSH server is running and accepts only the Mac''s key, from the local network.'
Write-Host 'Tell Claude these two lines:'
Write-Host "  user: $env:USERNAME"
Write-Host "  address: $($addresses -join ', ')"
