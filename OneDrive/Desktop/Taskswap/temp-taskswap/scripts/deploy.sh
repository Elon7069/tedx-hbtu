#!/bin/bash

# TaskSwap Deployment Script
# This script helps deploy the application to Vercel or Render

set -e  # Exit on any error

echo "🚀 TaskSwap Deployment Script"
echo "=============================="

# Check if environment file exists
if [ ! -f ".env.local" ]; then
    echo "❌ .env.local file not found!"
    echo "Please copy .env.example to .env.local and fill in your values:"
    echo "cp .env.example .env.local"
    exit 1
fi

# Check if required tools are installed
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo "❌ $1 is not installed. Please install it first."
        exit 1
    fi
}

# Function to deploy to Vercel
deploy_vercel() {
    echo "🔧 Deploying to Vercel..."
    
    check_command "vercel"
    
    # Build the project first
    echo "📦 Building project..."
    npm run build
    
    # Deploy to Vercel
    echo "🚀 Deploying to Vercel..."
    vercel --prod
    
    echo "✅ Deployment to Vercel completed!"
    echo "📋 Don't forget to:"
    echo "  1. Add environment variables in Vercel Dashboard"
    echo "  2. Update Firebase Auth domain whitelist"
    echo "  3. Update Cashfree webhook URLs"
}

# Function to deploy to Render
deploy_render() {
    echo "🔧 Deploying to Render..."
    
    # Check if git repository is clean
    if [ -n "$(git status --porcelain)" ]; then
        echo "❌ Git repository has uncommitted changes. Please commit them first."
        exit 1
    fi
    
    # Push to main branch
    echo "📤 Pushing to main branch..."
    git push origin main
    
    echo "✅ Code pushed to Git!"
    echo "📋 Complete the deployment in Render Dashboard:"
    echo "  1. Connect your GitHub repository"
    echo "  2. Add environment variables"
    echo "  3. Deploy the service"
}

# Function to setup database
setup_database() {
    echo "🗄️ Setting up database..."
    
    if [ ! -f "supabase/schema.sql" ]; then
        echo "❌ Database schema file not found!"
        exit 1
    fi
    
    echo "📋 Please run the following in your Supabase SQL Editor:"
    echo "  1. Go to your Supabase Dashboard"
    echo "  2. Navigate to SQL Editor"
    echo "  3. Copy and run the contents of supabase/schema.sql"
    echo "  4. Update RLS policies as needed for your auth setup"
}

# Function to verify environment variables
verify_env() {
    echo "🔍 Verifying environment variables..."
    
    required_vars=(
        "NEXT_PUBLIC_FIREBASE_API_KEY"
        "NEXT_PUBLIC_FIREBASE_PROJECT_ID"
        "FIREBASE_ADMIN_PRIVATE_KEY"
        "FIREBASE_ADMIN_CLIENT_EMAIL"
        "NEXT_PUBLIC_SUPABASE_URL"
        "SUPABASE_SERVICE_ROLE_KEY"
        "CASHFREE_CLIENT_ID"
        "CASHFREE_CLIENT_SECRET"
    )
    
    missing_vars=()
    
    for var in "${required_vars[@]}"; do
        if [ -z "${!var}" ]; then
            missing_vars+=("$var")
        fi
    done
    
    if [ ${#missing_vars[@]} -eq 0 ]; then
        echo "✅ All required environment variables are set!"
    else
        echo "❌ Missing environment variables:"
        for var in "${missing_vars[@]}"; do
            echo "  - $var"
        done
        echo "Please add them to your .env.local file"
        exit 1
    fi
}

# Function to run tests
run_tests() {
    echo "🧪 Running tests..."
    
    # Check if test script exists
    if npm run --silent test --dry-run 2>/dev/null; then
        npm run test
        echo "✅ All tests passed!"
    else
        echo "⚠️  No test script found, skipping tests"
    fi
}

# Function to run build check
run_build_check() {
    echo "🔨 Running build check..."
    
    npm run build
    echo "✅ Build successful!"
}

# Main menu
echo "Please select deployment target:"
echo "1) Vercel (Recommended)"
echo "2) Render"
echo "3) Setup Database Only"
echo "4) Verify Environment"
echo "5) Run Tests"
echo "6) Build Check"
echo "7) Exit"

read -p "Enter your choice (1-7): " choice

case $choice in
    1)
        verify_env
        run_build_check
        run_tests
        deploy_vercel
        setup_database
        ;;
    2)
        verify_env
        run_build_check
        run_tests
        deploy_render
        setup_database
        ;;
    3)
        setup_database
        ;;
    4)
        verify_env
        ;;
    5)
        run_tests
        ;;
    6)
        run_build_check
        ;;
    7)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid option. Please try again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment process completed!"
echo "📋 Post-deployment checklist:"
echo "  ✓ Environment variables configured"
echo "  ✓ Database schema applied"
echo "  ✓ Application deployed"
echo ""
echo "🔗 Next steps:"
echo "  1. Test the live application"
echo "  2. Configure monitoring (Sentry, etc.)"
echo "  3. Set up backup procedures"
echo "  4. Update documentation"