@echo off
echo بدء تشغيل أداة أتمة واتساب...
echo يرجى الانتظار حتى يتم تحميل التطبيق...

REM فتح المتصفح بعد 1.5 ثانية من بدء التطبيق
timeout /t 1 /nobreak > nul
start http://127.0.0.1:5000

REM تشغيل التطبيق
python run.py

pause
