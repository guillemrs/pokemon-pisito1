# Windows PowerShell 5.1+ and JDK 17+. All downloaded tools and keys stay outside the project.
param(
    [ValidateRange(1, 2100000000)] [int] $VersionCode = 1,
    [ValidatePattern('^[0-9][0-9A-Za-z._-]*$')] [string] $VersionName = '0.1.0'
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Invoke-BuildTool([string] $Program) {
    & $Program @args
    if ($LASTEXITCODE -ne 0) { throw "$Program failed ($LASTEXITCODE)." }
}

function Find-Jdk {
    if ($env:JAVA_HOME) { return $env:JAVA_HOME }
    # Oracle's Windows PATH shim exposes java and javac, but not jar or keytool.
    $ErrorActionPreference = 'Continue'
    $settings = & java.exe -XshowSettings:properties -version 2>&1 | ForEach-Object { $_.ToString() }
    return ($settings | Where-Object { $_ -match 'java\.home = ' }) -replace '^.*java\.home = ', ''
}

function Get-SdkFiles([string] $File, [string] $Sha256, [string[]] $Entries) {
    $archive = Join-Path $sdk $File
    if (!(Test-Path -LiteralPath $archive)) {
        Write-Host "Downloading $File from dl.google.com ..."
        Invoke-BuildTool curl.exe --retry 2 -fsSL "https://dl.google.com/android/repository/$File" -o "$archive.part"
        if ((Get-FileHash -LiteralPath "$archive.part").Hash -ne $Sha256) { throw "Invalid checksum for $File." }
        Move-Item -LiteralPath "$archive.part" -Destination $archive
    } elseif ((Get-FileHash -LiteralPath $archive).Hash -ne $Sha256) {
        throw "Invalid checksum. Remove the damaged SDK archive at $archive."
    }
    $source = [IO.Compression.ZipFile]::OpenRead($archive)
    try {
        foreach ($entry in $Entries) {
            $dest = Join-Path $work ([IO.Path]::GetFileName($entry))
            [IO.Compression.ZipFileExtensions]::ExtractToFile($source.GetEntry($entry), $dest)
        }
    } finally { $source.Dispose() }
}

function Sign-Game {
    # This local signing identity is stable across installations of later builds.
    $key = Join-Path $keys 'aventura.p12'
    $secret = Join-Path $keys 'password.dpapi'
    if ((Test-Path -LiteralPath $key) -ne (Test-Path -LiteralPath $secret)) {
        throw "Incomplete signing identity. Restore the original key and protected password at $keys."
    }
    if (!(Test-Path -LiteralPath $secret)) {
        $bytes = New-Object byte[] 32
        $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
        try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
        ConvertTo-SecureString ([Convert]::ToBase64String($bytes)) -AsPlainText -Force |
            ConvertFrom-SecureString | Set-Content -LiteralPath $secret -Encoding Ascii
    }
    $password = Get-Content -LiteralPath $secret | ConvertTo-SecureString
    $previous = $env:PISITO_SIGN_PASSWORD
    try {
        $env:PISITO_SIGN_PASSWORD = [Net.NetworkCredential]::new('', $password).Password
        if (!(Test-Path -LiteralPath $key)) {
            Invoke-BuildTool "$jdk\bin\keytool.exe" -genkeypair -alias aventura -keyalg RSA -keysize 3072 -validity 12000 -storetype PKCS12 -keystore $key '-storepass:env' PISITO_SIGN_PASSWORD -dname 'CN=Proyecto Pisito' -noprompt
        }
        Invoke-BuildTool $java '--enable-native-access=ALL-UNNAMED' -jar "$work\apksigner.jar" sign --ks $key --ks-key-alias aventura --ks-pass env:PISITO_SIGN_PASSWORD --v4-signing-enabled false --out "$work\game.apk" "$work\aligned.apk"
    } finally {
        $env:PISITO_SIGN_PASSWORD = $previous
        $password.Dispose()
    }
}

function Test-PackagedGame {
    Invoke-BuildTool "$work\zipalign.exe" -c 4 "$work\game.apk"
    Invoke-BuildTool $java '--enable-native-access=ALL-UNNAMED' -jar "$work\apksigner.jar" verify --verbose --print-certs "$work\game.apk"
    $apk = [IO.Compression.ZipFile]::OpenRead("$work\game.apk")
    try {
        if (!$apk.GetEntry('classes.dex')) { throw 'Missing classes.dex.' }
        $files = Get-ChildItem -LiteralPath $web -File -Recurse
        foreach ($file in $files) {
            $name = $file.FullName.Substring($web.Length + 1).Replace('\', '/')
            $asset = $apk.GetEntry("assets/$name")
            if (!$asset) { throw "Missing asset: $name" }
            $stream = $asset.Open()
            try {
                if ((Get-FileHash -InputStream $stream).Hash -ne (Get-FileHash -LiteralPath $file.FullName).Hash) {
                    throw "Asset mismatch: $name"
                }
            } finally { $stream.Dispose() }
        }
        Write-Host ("Verified {0} web files." -f $files.Count)
    } finally { $apk.Dispose() }
}

$project = Split-Path -Parent $PSScriptRoot
$web = Join-Path $project 'web'
$android = Join-Path $project 'android'
$dist = Join-Path $project 'dist'
$homeDir = Join-Path $env:LOCALAPPDATA 'ProyectoPisito'
$sdk = Join-Path $homeDir 'sdk'
$keys = Join-Path $homeDir 'signing'
$work = Join-Path $homeDir ("build-" + [Guid]::NewGuid().ToString('N'))
$jdk = Find-Jdk
if (!$jdk -or !(Test-Path -LiteralPath "$jdk\bin\javac.exe")) { throw 'Set JAVA_HOME to an installed JDK (17+).' }
$java = Join-Path $jdk 'bin\java.exe'
foreach ($file in 'index.html', 'icon.png') {
    if (!(Test-Path -LiteralPath "$web\$file")) { throw "Missing web/$file." }
}
New-Item -ItemType Directory -Force -Path $sdk, $keys, $dist, "$work\res\mipmap-xxxhdpi", "$work\classes" | Out-Null
try {
    Get-SdkFiles 'platform-35_r02.zip' '0988CACAD01B38A18A47BAC14A0695F246BC76C1B06C0EEB8EB0DC825AB0C8E0' @('android-35/android.jar')
    Get-SdkFiles 'build-tools_r35_windows.zip' '5753C679A1B90BCF6FBC9945A2CE39DFB9E74F1DF0831A1E1866AE5B594326F0' @(
        'android-15/aapt2.exe', 'android-15/zipalign.exe', 'android-15/lib64/libwinpthread-1.dll',
        'android-15/lib/apksigner.jar', 'android-15/lib/d8.jar'
    )
    Copy-Item -LiteralPath "$web\icon.png" -Destination "$work\res\mipmap-xxxhdpi\icon.png"
    Invoke-BuildTool "$work\aapt2.exe" compile --dir "$work\res" -o "$work\resources.zip"
    Invoke-BuildTool "$work\aapt2.exe" link -I "$work\android.jar" --manifest "$android\AndroidManifest.xml" --version-code $VersionCode --version-name $VersionName -A $web -o "$work\unsigned.apk" "$work\resources.zip"
    Invoke-BuildTool "$jdk\bin\javac.exe" -encoding UTF-8 --release 8 '-Xlint:-options' -classpath "$work\android.jar" -d "$work\classes" "$android\GameActivity.java"
    Invoke-BuildTool "$jdk\bin\jar.exe" cf "$work\game.jar" -C "$work\classes" .
    Invoke-BuildTool $java -cp "$work\d8.jar" com.android.tools.r8.D8 --release --min-api 24 --lib "$work\android.jar" --output $work "$work\game.jar"
    Invoke-BuildTool "$jdk\bin\jar.exe" uf "$work\unsigned.apk" -C $work classes.dex
    Invoke-BuildTool "$work\zipalign.exe" 4 "$work\unsigned.apk" "$work\aligned.apk"
    Sign-Game
    Test-PackagedGame
    $packageInfo = Invoke-BuildTool "$work\aapt2.exe" dump badging "$work\game.apk"
    if ($packageInfo -match '^uses-permission') { throw 'Unexpected Android permissions.' }
    $packageInfo | Select-String '^(package:|application-label:|minSdkVersion:|targetSdkVersion:|launchable-activity:)'
    $output = Join-Path $dist 'Proyecto-Pisito.apk'
    Copy-Item -LiteralPath "$work\game.apk" -Destination $output -Force
    Write-Host "$output  SHA-256 $((Get-FileHash -LiteralPath $output).Hash)"
} finally {
    $actual = (Resolve-Path -LiteralPath $work).Path
    if ((Split-Path -Parent $actual) -eq $homeDir -and (Split-Path -Leaf $actual) -match '^build-[a-f0-9]{32}$') {
        Remove-Item -LiteralPath $actual -Recurse -Force
    }
}
