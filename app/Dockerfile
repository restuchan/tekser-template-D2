# import image node versi 18 alpine
FROM node:18-alpine

# Tentukan folder kerja di dalam container (jangan di root)
WORKDIR /usr/src/app

# Copy file package.json dan package-lock.json dulu
COPY package*.json ./

# Install dependencies (library)
RUN npm install

# Copy seluruh kode program ke dalam container
COPY . .

# Buka port 3000 (Sesuai app.js)
EXPOSE 3000

# Perintah untuk menyalakan server saat container jalan
CMD ["node", "app.js"]