
#!/usr/bin/env python
# -*- coding: utf-8 -*-

"""
أداة أتمة واتساب - نقطة بداية التطبيق
"""

import os
import sys
import webbrowser
from threading import Timer

# إضافة المسار الحالي إلى sys.path
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, current_dir)

try:
    from app import app
    print("تم استيراد تطبيق Flask بنجاح")
except ImportError as e:
    print(f"خطأ في استيراد تطبيق Flask: {e}")
    sys.exit(1)

def open_browser():
    """فتح المتصفح تلقائياً بعد بدء التطبيق"""
    try:
        webbrowser.open('http://127.0.0.1:5000')
        print("تم فتح المتصفح")
    except Exception as e:
        print(f"لم يتمكن من فتح المتصفح: {e}")

if __name__ == '__main__':
    print("بدء تشغيل أداة أتمة واتساب...")
    print("يرجى الانتظار حتى يتم تحميل التطبيق...")

    # فتح المتصفح بعد 1.5 ثانية من بدء التطبيق
    Timer(1.5, open_browser).start()

    # تشغيل التطبيق
    try:
        app.run(debug=True, host='0.0.0.0', port=5000, use_reloader=False)
    except Exception as e:
        print(f"خطأ في تشغيل التطبيق: {e}")
        sys.exit(1)
