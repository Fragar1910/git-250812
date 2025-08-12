#!/bin/bash

# Calculadora Gráfica - Script de Instalación
echo "🧮 Instalando Calculadora Gráfica..."

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instala Node.js 16 o superior."
    echo "📥 Descarga desde: https://nodejs.org/"
    exit 1
fi

# Verificar versión de Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js versión $NODE_VERSION detectada. Se requiere versión 16 o superior."
    exit 1
fi

echo "✅ Node.js $(node -v) detectado"

# Verificar si npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado."
    exit 1
fi

echo "✅ npm $(npm -v) detectado"

# Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencias instaladas correctamente"
else
    echo "❌ Error al instalar dependencias"
    exit 1
fi

echo ""
echo "🎉 ¡Instalación completada!"
echo ""
echo "Para ejecutar la calculadora:"
echo "  npm start"
echo ""
echo "Para desarrollo (con DevTools):"
echo "  npm run dev"
echo ""
echo "Para construir la aplicación:"
echo "  npm run build"
echo ""
echo "¡Disfruta tu nueva calculadora gráfica! 🚀" 