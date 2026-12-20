# Lets one trusted computer on the same network log in to this Windows PC over SSH, with a key only.
# It is how the Mac that holds this course reaches the GPU PC to run labs and audio jobs.
#
# Run in PowerShell opened with "Run as administrator", from the repository folder:
#   powershell -ExecutionPolicy Bypass -File scripts\pc\enable-ssh.ps1 -AllowFrom <the Mac's address>
# Undo everything it did:
#   powershell -ExecutionPolicy Bypass -File scripts\pc\enable-ssh.ps1 -Undo
#
# What it changes on this PC:
#   1. installs Windows' own OpenSSH server (the sshd service) and starts it with Windows;
#   2. allows exactly one public key to log in (the one below), for this Windows account;
#   3. turns password logins over SSH off, so only that key works;
#   4. opens port 22 in the firewall for one address (-AllowFrom), or without it for the local
#      network, and then only while Windows calls that network Private.
# The firewall stays shut until the server is confirmed to accept keys only. If any step fails,
# the server is stopped and disabled again.

param(
    [string]$AllowFrom = 'LocalSubnet',
    [switch]$Undo
)

$ErrorActionPreference = 'Stop'

# The public half of the Mac's key. A public key is not a secret: it only lets its owner in.
$AllowedKey = 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABgQC+puQUl3Klwbw3RLCl2P5IcuDhYyWVx866l3kLydOV8CFXWZXDR+JtvEhU7Sf1yIaF5Z//0vENBDfRLMcI9P3c2tnX5JL7Zu6wC6yPXMZT5e9/EjL28BcZzAhbFC+Tz6I/DPhDt7VvQmqQoTd0fK6cfFY6G0cf96xbbTtiW+YeSYokeHM7GILCCqYb7cu09rmyhFORI2VJMNuYnE5MRV1f6W43E2a4uS9DaztqQlT2aoI4KEaPbeSyx7i0gzzmr+bP/qUgnLi1eZMgkXFH8MDkAlrOMk93RawCMqoVUx02Od6OqRPDSmi8ItWLLy9YX4WrPI0elNocGcLWW2/GrCnDUd6+SIzf84PRc1MjlwQsV59PwxIkKngkjdBfISIbg6k0XJTilf2PPDOVtN/gL0hycqZp34STf2nQbhFVX8BeHH3tmZ1aLivAJ+CF7hggH8pOoX+sJKB9/RxjHcL1ethYefXFNDq29Qj90hzoWyghHp5jXCWaf8k1Ot+PWoirt8U= mac-of-the-course-owner'
$RuleName = 'ssh-local-subnet'
$DefaultRuleName = 'OpenSSH-Server-In-TCP'
$SshData = Join-Path $env:ProgramData 'ssh'
$AdminKeys = Join-Path $SshData 'administrators_authorized_keys'
$UserKeys = Join-Path (Join-Path $env:USERPROFILE '.ssh') 'authorized_keys'
$ConfigPath = Join-Path $SshData 'sshd_config'
$SshdExe = Join-Path $env:WINDIR 'System32\OpenSSH\sshd.exe'

function Assert-Administrator {
    $principal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
    if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
        throw 'Open PowerShell with "Run as administrator" and run this again.'
    }
}

# The firewall is what keeps SSH inside the local network, so it must be on for every profile.
function Assert-FirewallOn {
    $off = @(Get-NetFirewallProfile | Where-Object { $_.Enabled -eq 'False' })
    if ($off.Count -gt 0) {
        throw "Windows Firewall is off for: $($off.Name -join ', '). Turn it on first, then run this again."
    }
}

# Who may connect. One address works on any network; the whole local network only on a Private one.
function Get-RuleScope {
    if ($AllowFrom -match '^\d{1,3}(\.\d{1,3}){3}$') {
        return @{ RemoteAddress = $AllowFrom; Profile = 'Any' }
    }
    if ($AllowFrom -ne 'LocalSubnet') {
        throw '-AllowFrom must be an IPv4 address such as 192.168.1.20, or be left out.'
    }
    $public = @(Get-NetConnectionProfile | Where-Object { $_.NetworkCategory -eq 'Public' })
    if ($public.Count -gt 0) {
        throw "Windows calls the network '$($public[0].Name)' Public. Run this again with -AllowFrom <the Mac's address> to allow only that computer."
    }
    return @{ RemoteAddress = 'LocalSubnet'; Profile = @('Private', 'Domain') }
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

# Asks the server itself what it will do, instead of trusting the file that was written.
function Assert-KeysOnly {
    $effective = @(& $SshdExe -T)
    if ($LASTEXITCODE -ne 0) { throw 'The SSH server rejected its configuration file.' }
    if (-not ($effective -contains 'passwordauthentication no')) {
        throw 'The SSH server would still accept passwords.'
    }
}

function Close-Firewall {
    Get-NetFirewallRule -Name $DefaultRuleName -ErrorAction SilentlyContinue | Disable-NetFirewallRule
    Get-NetFirewallRule -Name $RuleName -ErrorAction SilentlyContinue | Remove-NetFirewallRule
}

function Disable-SshServer {
    Close-Firewall
    Stop-Service sshd -ErrorAction SilentlyContinue
    Set-Service -Name sshd -StartupType Disabled -ErrorAction SilentlyContinue
}

# Other rules that already let port 22 in. They may be the owner's own, so they are reported, not changed.
function Get-OtherSshRules {
    @(Get-NetFirewallPortFilter -Protocol TCP |
        Where-Object { @($_.LocalPort) -contains '22' } |
        Get-NetFirewallRule |
        Where-Object { $_.Direction -eq 'Inbound' -and $_.Action -eq 'Allow' -and $_.Enabled -eq 'True' -and $_.Name -ne $RuleName })
}

Assert-Administrator

if ($Undo) {
    Disable-SshServer
    Remove-KeyLine $AdminKeys
    Remove-KeyLine $UserKeys
    Write-Host 'Undone: the SSH server is stopped and disabled, the firewall rule and the key are removed.'
    exit 0
}

# Checks that change nothing come first.
$scope = Get-RuleScope
Assert-FirewallOn

try {
    $capability = Get-WindowsCapability -Online -Name 'OpenSSH.Server*'
    if (-not $capability) { throw 'This Windows does not offer the OpenSSH server feature.' }
    if ($capability.State -ne 'Installed') {
        Write-Host 'Installing the OpenSSH server (this can take a minute)...'
        Add-WindowsCapability -Online -Name $capability.Name | Out-Null
    }

    # Shut the door before the server runs at all: nothing reaches port 22 from here on.
    Close-Firewall
    Stop-Service sshd -ErrorAction SilentlyContinue

    # A first start creates the host keys and sshd_config. The firewall is shut, so nobody can reach it.
    if (-not (Test-Path $ConfigPath)) {
        Start-Service sshd
        Stop-Service sshd
    }

    Set-KeysOnly
    Add-KeyLine $AdminKeys
    # sshd ignores the administrators' key file unless only Administrators and SYSTEM can touch it.
    icacls.exe $AdminKeys /inheritance:r /grant '*S-1-5-32-544:F' /grant '*S-1-5-18:F' | Out-Null
    if ($LASTEXITCODE -ne 0) { throw 'Could not restrict who may change the key file.' }
    Add-KeyLine $UserKeys

    Set-Service -Name sshd -StartupType Automatic
    Start-Service sshd
    Assert-KeysOnly

    # Only now, with keys only confirmed, is the port opened, and only as far as $scope says.
    New-NetFirewallRule -Name $RuleName -DisplayName 'SSH for the course Mac' -Direction Inbound -Protocol TCP -LocalPort 22 -Action Allow @scope | Out-Null
} catch {
    Disable-SshServer
    Write-Host ''
    Write-Host "Stopped, and the SSH server is off again. Reason: $($_.Exception.Message)"
    exit 1
}

$addresses = @(Get-NetIPAddress -AddressFamily IPv4 |
    Where-Object { $_.IPAddress -notlike '169.254.*' -and $_.IPAddress -ne '127.0.0.1' -and $_.InterfaceAlias -notmatch 'vEthernet|WSL|Loopback|Bluetooth' } |
    Select-Object -ExpandProperty IPAddress)

Write-Host ''
Write-Host "Done. The SSH server accepts only the Mac's key, from: $($scope.RemoteAddress)."
$others = Get-OtherSshRules
if ($others.Count -gt 0) {
    Write-Host 'Note: these other firewall rules also let port 22 in. Turn them off if you do not need them:'
    $others | ForEach-Object { Write-Host "  - $($_.DisplayName) [$($_.Name)]" }
}
Write-Host 'Tell Claude these two lines:'
Write-Host "  user: $env:USERNAME"
Write-Host "  address: $($addresses -join ', ')"
