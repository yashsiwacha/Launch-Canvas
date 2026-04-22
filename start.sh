#!/bin/bash

# Launch Canvas Local Development Startup Script

echo "🚀 Starting Launch Canvas Development Environment..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Start services
echo "📦 Starting containers..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start (30 seconds)..."
sleep 30

# Check if services are running
if docker-compose ps | grep -q "postgresql.*running"; then
    echo "✅ Database started"
else
    echo "❌ Database failed to start"
    exit 1
fi

if docker-compose ps | grep -q "coaching-saas-backend.*running"; then
    echo "✅ Backend started"
else
    echo "❌ Backend failed to start"
fi

if docker-compose ps | grep -q "coaching-saas-frontend.*running"; then
    echo "✅ Frontend started"
else
    echo "❌ Frontend failed to start"
fi

echo ""
echo "🎉 Launch Canvas is ready!"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "🔌 API: http://localhost:8080/api"
echo "🐘 Database: localhost:5432"
echo ""
echo "🔑 Demo Credentials:"
echo "   Email: admin@demo.com"
echo "   Password: admin123"
echo ""
echo "📖 To view logs: docker-compose logs -f"
echo "🛑 To stop: docker-compose down"
