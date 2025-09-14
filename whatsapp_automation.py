
# WhatsApp Automation Tool
# أداة أتمة واتساب

import time
from datetime import datetime
import pyautogui
import pandas as pd
from openpyxl import Workbook

class WhatsAppAutomation:
    def __init__(self):
        """تهيئة الأداة"""
        print("تم تهيئة أداة أتمة واتساب")
        self.contacts = []
        self.messages = []
        self.scheduled_messages = []

    def add_contact(self, name, number):
        """إضافة جهة اتصال"""
        contact = {"name": name, "number": number}
        self.contacts.append(contact)
        print(f"تمت إضافة {name} إلى جهات الاتصال")

    def send_message(self, contact_name, message):
        """إرسال رسالة لجهة اتصال محددة"""
        # هنا سيكون الكود الفعلي لإرسال الرسالة
        print(f"جاري إرسال الرسالة إلى {contact_name}: {message}")
        # هذا مثال فقط - في التطبيق الفعلي سنستخدم مكتبة مثل pywhatkit

    def schedule_message(self, contact_name, message, date_time):
        """جدولة رسالة لإرسالها في وقت محدد"""
        scheduled = {
            "contact": contact_name,
            "message": message,
            "datetime": date_time,
            "status": "مجدول"
        }
        self.scheduled_messages.append(scheduled)
        print(f"تم جدولة الرسالة لـ {contact_name} في {date_time}")

    def export_contacts(self, filename="contacts.csv"):
        """تصدير جهات الاتصال إلى ملف CSV"""
        df = pd.DataFrame(self.contacts)
        df.to_csv(filename, index=False)
        print(f"تم تصدير جهات الاتصال إلى {filename}")

    def run_scheduled_messages(self):
        """تشغيل الرسائل المجدولة"""
        now = datetime.now()
        for msg in self.scheduled_messages:
            msg_time = datetime.strptime(msg["datetime"], "%Y-%m-%d %H:%M")
            if msg_time <= now:
                self.send_message(msg["contact"], msg["message"])
                msg["status"] = "تم الإرسال"

# مثال للاستخدام
if __name__ == "__main__":
    # إنشاء نسخة من الأداة
    wa_tool = WhatsAppAutomation()

    # إضافة جهات اتصال
    wa_tool.add_contact("أحمد", "1234567890")
    wa_tool.add_contact("فاطمة", "0987654321")

    # إرسال رسالة
    wa_tool.send_message("أحمد", "مرحباً! كيف حالك؟")

    # جدولة رسالة
    wa_tool.schedule_message("فاطمة", "رسالة مجدولة", "2023-12-31 15:30")

    # تصدير جهات الاتصال
    wa_tool.export_contacts()
