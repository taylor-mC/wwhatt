
from flask import Flask, render_template, request, jsonify, redirect, url_for, flash
import os
import json
import pandas as pd
from datetime import datetime
import threading
import time
from whatsapp_automation import WhatsAppAutomation

app = Flask(__name__)
app.secret_key = "whatsapp_automation_secret_key"

# إنشاء نسخة من أداة أتمة واتساب
wa_tool = WhatsAppAutomation()

# مسار لحفظ الملفات
UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

@app.route('/')
def index():
    """الصفحة الرئيسية للتطبيق"""
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    """لوحة التحكم الرئيسية"""
    return render_template('dashboard.html')

@app.route('/contacts')
def contacts():
    """صفحة إدارة جهات الاتصال"""
    return render_template('contacts.html')

@app.route('/messages')
def messages():
    """صفحة إدارة الرسائل"""
    return render_template('messages.html')

@app.route('/schedule')
def schedule():
    """صفحة جدولة الرسائل"""
    return render_template('schedule.html')

@app.route('/analytics')
def analytics():
    """صفحة التحليلات والإحصائيات"""
    return render_template('analytics.html')

@app.route('/settings')
def settings():
    """صفحة الإعدادات"""
    return render_template('settings.html')

# واجهات برمجية API
@app.route('/api/contacts', methods=['GET'])
def get_contacts():
    """الحصول على قائمة جهات الاتصال"""
    return jsonify(wa_tool.contacts)

@app.route('/api/contacts', methods=['POST'])
def add_contact():
    """إضافة جهة اتصال جديدة"""
    data = request.json
    name = data.get('name')
    number = data.get('number')

    if name and number:
        wa_tool.add_contact(name, number)
        return jsonify({"status": "success", "message": "تمت إضافة جهة الاتصال بنجاح"})
    return jsonify({"status": "error", "message": "الرجاء إدخال الاسم ورقم الهاتف"}), 400

@app.route('/api/messages', methods=['POST'])
def send_message():
    """إرسال رسالة"""
    data = request.json
    contact_name = data.get('contact_name')
    message = data.get('message')

    if contact_name and message:
        wa_tool.send_message(contact_name, message)
        return jsonify({"status": "success", "message": "تم إرسال الرسالة بنجاح"})
    return jsonify({"status": "error", "message": "الرجاء إدخال اسم جهة الاتصال والرسالة"}), 400

@app.route('/api/schedule', methods=['POST'])
def schedule_message():
    """جدولة رسالة"""
    data = request.json
    contact_name = data.get('contact_name')
    message = data.get('message')
    date_time = data.get('date_time')

    if contact_name and message and date_time:
        wa_tool.schedule_message(contact_name, message, date_time)
        return jsonify({"status": "success", "message": "تم جدولة الرسالة بنجاح"})
    return jsonify({"status": "error", "message": "الرجاء إدخال جميع البيانات المطلوبة"}), 400

@app.route('/api/scheduled_messages', methods=['GET'])
def get_scheduled_messages():
    """الحصول على الرسائل المجدولة"""
    return jsonify(wa_tool.scheduled_messages)

@app.route('/api/export_contacts', methods=['GET'])
def export_contacts_route():
    """تصدير جهات الاتصال"""
    filename = "contacts.csv"
    wa_tool.export_contacts(filename)
    return jsonify({"status": "success", "message": f"تم تصدير جهات الاتصال إلى {filename}"}), 200

# تشغيل الخلفية للرسائل المجدولة
def background_scheduler():
    """تشغيل الرسائل المجدولة في الخلفية"""
    while True:
        wa_tool.run_scheduled_messages()
        time.sleep(60)  # التحقق كل دقيقة

# بدء تشغيل جدول الرسائل المجدولة في خيط منفصل
scheduler_thread = threading.Thread(target=background_scheduler, daemon=True)
scheduler_thread.start()

if __name__ == '__main__':
    app.run(debug=True)
