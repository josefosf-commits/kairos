#!/usr/bin/env bash
# Versão 16:9 (galeria do Fiverr): o vertical dentro da moldura
set -euo pipefail
node -e "const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});await p.goto('file://'+process.cwd()+'/moldura.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'build/moldura.png',omitBackground:true});await b.close()})()"
ffmpeg -y -loglevel error -i build/FIVERR-SAMPLE-VERTICAL.mp4 -loop 1 -i build/moldura.png -filter_complex "[0:v]scale=576:1024,pad=1920:1080:1210:28[v];[v][1:v]overlay=shortest=1,format=yuv420p[o]" -map "[o]" -map 0:a -c:v libx264 -crf 18 -preset medium -c:a copy -movflags +faststart build/FIVERR-SAMPLE-16x9.mp4
