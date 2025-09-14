FROM node:lts-alpine as build

WORKDIR /app

# نسخ ملف package.json أولاً للاستفادة من التخزين المؤقت
COPY package.json yarn.lock ./

# تثبيت التبعيات
RUN yarn install --frozen-lockfile

# نسخ باقي الملفات
COPY . .

# بناء التطبيق
RUN yarn build

# ---------------

# استخدام صورة أقل حجمًا للإنتاج
FROM node:lts-alpine as production

WORKDIR /app

# نسخ ملفات package.json و yarn.lock
COPY package.json yarn.lock ./

# تثبيت التبعيات للإنتاج فقط
RUN yarn install --production --frozen-lockfile

# نسخ الملفات المبنية من مرحلة البناء
COPY --from=build /app/build ./build
COPY --from=build /app/src/auth_config.json ./src/auth_config.json
COPY --from=build /app/server.js .
COPY --from=build /app/api-server.js .

# تعيين متغيرات البيئة
ENV NODE_ENV=production
ENV SERVER_PORT=3000
ENV API_PORT=3001

# فتح المنافذ
EXPOSE 3000 3001

# تشغيل التطبيق
CMD ["yarn", "prod"]
