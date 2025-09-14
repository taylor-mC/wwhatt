# دليل نشر المشروع باستخدام Docker

هذا الملف يقدم إرشادات مفصلة حول كيفية نشر هذا المشروع باستخدام Docker.

## المتطلبات

- Docker
- Docker Compose (اختياري، لكن موصى به)

## بناء الصورة Docker

يمكنك بناء صورة Docker باستخدام أحد الطريقتين التاليتين:

### الطريقة 1: استخدام ملفات exec.sh أو exec.ps1

1. على أنظمة Linux/Mac:
```bash
chmod +x exec.sh
./exec.sh
```

2. على Windows:
```powershell
.\exec.ps1
```

### الطريقة 2: استخدام Docker مباشرة

```bash
docker build -t auth0-react-sample .
docker run --init -p 3000:3000 -p 3001:3001 -it auth0-react-sample
```

### الطريقة 3: استخدام Docker Compose (موصى بها)

```bash
docker-compose up --build
```

لتشغيل الخوادم في الخلفية (وضع منفصل):
```bash
docker-compose up -d --build
```

## إدارة الحاويات

### عرض الحاويات النشطة
```bash
docker ps
```

### إيقاف الحاويات
```bash
docker-compose down
```

### إعادة بناء الحاويات
```bash
docker-compose up --build --force-recreate
```

### الوصول إلى سجلات الحاويات
```bash
docker-compose logs -f
```

## المتغيرات البيئة

يمكنك تعيين المتغيرات البيئة المختلفة عن طريق تعديل ملف docker-compose.yml أو تمريرها مباشرة:

```bash
docker-compose up -d   -e NODE_ENV=production   -e SERVER_PORT=3000   -e API_PORT=3001
```

## التخصيص

### تعيين منافذ مختلفة
يمكنك تعيين منافذ مختلفة على جهازك المحلي عن طريق تعديل أجزاء `-p` في ملف exec.sh أو exec.ps1، أو في ملف docker-compose.yml.

### تعيين متغيرات البيئة
يمكنك تعيين متغيرات البيئة المختلفة مثل `NODE_ENV` أو `SERVER_PORT` عن طريق تعديل ملف docker-compose.yml أو تمريرها عند تشغيل الأمر.

## استكشاف الأخطاء وإصلاحها

1. إذا واجهت مشاكل في الوصول إلى التطبيق، تأكد من أن المنافذ 3000 و 3001 متاحة على جهازك.

2. يمكنك التحقق من سجلات الحاوية باستخدام:
```bash
docker logs <container_id>
```

3. إذا كنت تستخدم Docker Compose، يمكنك عرض سجلات جميع الخدمات:
```bash
docker-compose logs
```

## نظرة عامة على الهيكل

- **Dockerfile**: يحدد كيفية بناء صورة Docker للتطبيق
- **docker-compose.yml**: يحدد كيفية تشغيل التطبيق باستخدام Docker Compose
- **.dockerignore**: يحدد الملفات التي يجب تجاهلها عند بناء الصورة
- **exec.sh** و **exec.ps1**: نصوص للبناء والتشغيل على أنظمة Linux/Mac و Windows على التوالي
