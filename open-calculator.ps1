$htmlPath = "file:///C:/Users/aegv/Documents/Pixie%20Calculator/index.html"
$profilePath = "C:/Users/aegv/Documents/Pixie Calculator/calculator-profile"

Start-Process msedge -ArgumentList "--app=$htmlPath", "--window-size=360,540", "--user-data-dir=$profilePath"