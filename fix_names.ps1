$files = Get-ChildItem 'f:\Carserv24' -Filter '*.html'
foreach($f in $files){
    $content = Get-Content $f.FullName -Raw -Encoding UTF8
    $updated = $content.Replace('Revoex', 'Rynoex')
    Set-Content -Path $f.FullName -Value $updated -Encoding UTF8 -NoNewline
    Write-Host "Done: $($f.Name)"
}
Write-Host "All files updated!"
