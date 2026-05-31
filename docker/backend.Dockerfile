FROM mcr.microsoft.com/playwright:v1.49.1-jammy
WORKDIR /app
COPY package.json package-lock.json* ./
COPY backend/package.json ./backend/package.json
RUN npm install --workspace backend
COPY backend ./backend
WORKDIR /app/backend
RUN npm run build
CMD ["npm", "run", "start"]
