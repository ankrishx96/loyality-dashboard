FROM node:20-alpine AS builder
WORKDIR /app

# Build arguments for environment variables
ARG NEXT_APP_VERSION
ARG NEXT_APP_ENVIRONMENT
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_PULSE_ASSIST_URL

# Set environment variables for build
ENV NEXT_APP_VERSION=$NEXT_APP_VERSION
ENV NEXT_APP_ENVIRONMENT=$NEXT_APP_ENVIRONMENT
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_PULSE_ASSIST_URL=$NEXT_PUBLIC_PULSE_ASSIST_URL

COPY package.json package-lock.json* ./
RUN npm ci --legacy-peer-deps
COPY . .
RUN npm run build

# Production image
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Accept environment variables at runtime (optional, for runtime injection)
ARG NEXT_APP_VERSION
ARG NEXT_APP_ENVIRONMENT
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_PULSE_ASSIST_URL
ENV NEXT_APP_VERSION=$NEXT_APP_VERSION
ENV NEXT_APP_ENVIRONMENT=$NEXT_APP_ENVIRONMENT
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_PULSE_ASSIST_URL=$NEXT_PUBLIC_PULSE_ASSIST_URL

# Copy only necessary files
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.ts* ./next.config.ts*
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000
CMD ["npm", "start"]
