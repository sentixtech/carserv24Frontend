$files = Get-ChildItem 'f:\Carserv24' -Filter '*.html'
foreach($f in $files){
    # Remove read-only attribute
    attrib -r $f.FullName
    $c = Get-Content $f.FullName -Raw -Encoding UTF8
    $c = $c -replace '\+91 98765 43210', '+91 89057 64039'
    $c = $c -replace '\+91 98765 43211', '+91 89057 64039'
    $c = $c.Replace('Powered by <a href="#">Revoex Softech Pvt. Ltd.</a>', 'Powered by <a href="http://www.rynoex.com">Rynoex Softech PVT LTD</a>')
    Set-Content -Path $f.FullName -Value $c -Encoding UTF8 -NoNewline
    Write-Host "Done: $($f.Name)"
}
Write-Host "All files updated!"
