import os

# Step 1: Pull latest code
os.system("git pull origin dev")

# Step 2: Install dependencies
os.system("npm install")

# Step 3: Build the React project
os.system("npm run build")

# Step 4: Remove old build files from NGINX
os.system("sudo rm -rf /usr/share/nginx/mpt/html/*")

# Step 5: Copy new build files to NGINX directory
os.system("sudo cp -r build/* /usr/share/nginx/mpt/html/")

# Step 6: Restart NGINX
os.system("sudo systemctl restart nginx")
print("Frontend deployed and NGINX restarted.
